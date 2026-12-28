import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { FXAAPass } from "three/examples/jsm/postprocessing/FXAAPass.js";
import {
  coilWraps,
  concreteNoise,
  cutEdge,
  lightShaft,
  rng,
  rolledSteel,
  sawnEnd,
  softDot,
  stencil,
  timber,
} from "./steelTextures";

/* ---------- helpers ---------- */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const seg = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- layout (floor is y = 0) ---------- */
const FOV = 34;
const TABLE_Y = 0.62; // top of the rollers
const COIL_X = -2.6;
const COIL_R = 1.25;
const COIL_R_END = 1.02;
const BORE_R = 0.48;
const WIDTH = 1.35; // strip width
const GATE_X = -0.6;
const PLATES = 5;
const PLATE_L = 0.95;
const PLATE_T = 0.07;
const CUT_GAP = 0.09;
const STACK_X = 2.45;
const BAR_R = 0.115;
const BAR_LEN = 3.4;
const BAR_X = -0.7;
const BAR_Z = 2.35;
const GRADES = ["IS 2062 E350", "S355JR", "S355J2+N", "SA 572 Gr 50", "IS 2062 E350BR"];

/** Picked by a short self-test on load, then lowered if frames run late. */
const QUALITY = [
  { samples: 4, taps: 12, mirror: 1024, bloomScale: 1, maxDpr: 1.75, halfRate: false },
  { samples: 0, taps: 8, mirror: 512, bloomScale: 0.5, maxDpr: 1.25, halfRate: false },
  { samples: 0, taps: 5, mirror: 384, bloomScale: 0.35, maxDpr: 1, halfRate: true },
  { samples: 0, taps: 4, mirror: 256, bloomScale: 0.3, maxDpr: 0.75, halfRate: true },
];

/**
 * Phones have small, dense screens: resolution matters most there, so the
 * effects are trimmed first and the pixel ratio stays high.
 */
const PHONE_QUALITY: typeof QUALITY = [
  { samples: 4, taps: 8, mirror: 512, bloomScale: 0.5, maxDpr: 2, halfRate: true },
  { samples: 4, taps: 6, mirror: 384, bloomScale: 0.4, maxDpr: 1.75, halfRate: true },
  { samples: 0, taps: 5, mirror: 256, bloomScale: 0.35, maxDpr: 1.6, halfRate: true },
  { samples: 0, taps: 4, mirror: 256, bloomScale: 0.3, maxDpr: 1.25, halfRate: true },
];

interface Shot {
  p: number;
  x: number;
  y: number;
  /** world width that should fit the picture area */
  w: number;
  az: number;
  el: number;
}

const SHOTS: Shot[] = [
  { p: 0, x: -2.5, y: 1.55, w: 4.9, az: -0.62, el: 0.05 },
  { p: 0.15, x: -2.4, y: 1.5, w: 4.5, az: -0.5, el: 0.06 },
  { p: 0.27, x: -0.4, y: 1.15, w: 6.9, az: 0.42, el: 0.13 },
  { p: 0.4, x: 0.3, y: 1.1, w: 8.3, az: 0.34, el: 0.16 },
  { p: 0.52, x: STACK_X, y: 1.95, w: 4.4, az: 0.46, el: 0.18 },
  { p: 0.62, x: STACK_X, y: 1.9, w: 4.2, az: 0.56, el: 0.19 },
  { p: 0.74, x: -0.7, y: 1.05, w: 6.6, az: 0.5, el: 0.12 },
  { p: 0.83, x: -0.7, y: 1.05, w: 6.4, az: 0.4, el: 0.13 },
  { p: 0.94, x: -0.3, y: 1.2, w: 8.2, az: 0.36, el: 0.14 },
  { p: 1, x: -0.3, y: 1.2, w: 8, az: 0.28, el: 0.14 },
];

function shotAt(p: number) {
  let i = 0;
  while (i < SHOTS.length - 2 && p > SHOTS[i + 1].p) i++;
  const a = SHOTS[i];
  const b = SHOTS[i + 1];
  const t = seg(p, a.p, b.p);
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    w: lerp(a.w, b.w, t),
    az: lerp(a.az, b.az, t),
    el: lerp(a.el, b.el, t),
  };
}

/* ---------- polished concrete with blurred live reflections ---------- */
const FLOOR_SHADER = {
  name: "PolishedConcrete",
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uHeat: { value: 0 },
    uNoise: { value: null },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorld;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uHeat;
    varying vec4 vUv;
    varying vec3 vWorld;
    uniform sampler2D uNoise;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main() {
      vec2 w = vWorld.xz;
      vec4 coarse = texture2D(uNoise, w * 0.09);
      float n = coarse.r;
      float fine = texture2D(uNoise, w * 0.61).g;
      vec2 uv = vUv.xy / vUv.w + (texture2D(uNoise, w * 0.35).rg - 0.5) * 0.006;

      float rough = mix(0.45, 1.5, n);
      vec3 refl = vec3(0.0);
      float total = 0.0;
      float seed = hash(gl_FragCoord.xy);
      for (int i = 0; i < TAPS; i++) {
        float fi = float(i) + seed;
        float a = fi * 2.39996;
        float r = sqrt(fi / float(TAPS));
        vec2 o = vec2(cos(a) * 0.009, sin(a) * 0.028) * r * rough;
        float k = 1.0 - r * 0.6;
        refl += min(texture2D(tDiffuse, uv + o).rgb, vec3(3.0)) * k;
        total += k;
      }
      refl /= total;

      vec3 view = normalize(cameraPosition - vWorld);
      float fres = pow(1.0 - clamp(view.y, 0.0, 1.0), 4.0);

      // slab joints
      vec2 j = abs(fract(w / 4.6 + vec2(0.36, 0.17)) - 0.5) * 4.6;
      float joint = 1.0 - smoothstep(0.012, 0.03, min(2.3 - j.x, 2.3 - j.y));

      vec3 base = color * (0.55 + n * 0.75 + (fine - 0.5) * 0.35);
      float pool = exp(-dot(w - vec2(0.5, 0.5), w - vec2(0.5, 0.5)) * 0.018);
      base *= 0.35 + pool * 1.15;
      base *= 1.0 - joint * 0.65;
      base += vec3(1.0, 0.36, 0.08) * uHeat * exp(-abs(w.y - ${BAR_Z.toFixed(2)}) * 1.5) * 0.12
              * exp(-abs(w.x - ${BAR_X.toFixed(2)}) * 0.35);

      vec3 c = base + refl * (0.16 + 0.5 * fres) * (1.15 - rough * 0.35) * (1.0 - joint * 0.5);
      float d = length(w - vec2(0.0, 2.0));
      gl_FragColor = vec4(c, 1.0 - smoothstep(9.0, 26.0, d));
    }`,
};

const BACKDROP_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

/** Photo of the yard, graded towards the site's navy and gold. */
const BACKDROP_FRAG = /* glsl */ `
  uniform sampler2D map;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(map, vUv).rgb;
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    vec3 cool = l * vec3(0.42, 0.68, 1.15);
    vec3 warm = c * vec3(1.25, 0.98, 0.68);
    vec3 g = mix(cool, warm, smoothstep(0.05, 0.6, l) * 0.8);
    g *= 0.42 + smoothstep(0.45, 1.0, l) * 0.95;
    gl_FragColor = vec4(g, 1.0);
  }`;

export interface SteelWorld {
  resize(width: number, height: number): void;
  /** Times a few frames and settles on a quality this device can hold. */
  calibrate(): void;
  render(progress: number, dt: number): void;
  dispose(): void;
}

export function createSteelWorld(
  host: HTMLCanvasElement,
  photo: THREE.Texture,
  lowPower: boolean
): SteelWorld {
  const renderer = new THREE.WebGLRenderer({
    canvas: host,
    antialias: false,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const levels = lowPower ? PHONE_QUALITY : QUALITY;
  let tier = 0;
  let frame = 0;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#050d18");
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);

  /* ---------- reflections: the yard photo plus long strip lights ---------- */
  photo.colorSpace = THREE.SRGBColorSpace;
  const envScene = new THREE.Scene();
  const envPhoto = photo.clone();
  envPhoto.wrapS = THREE.MirroredRepeatWrapping;
  envPhoto.repeat.set(2, 1);
  envScene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(20, 48, 24),
      new THREE.MeshBasicMaterial({ map: envPhoto, side: THREE.BackSide, color: "#5f7896" })
    )
  );
  const strip = (
    color: string,
    power: number,
    size: [number, number],
    pos: [number, number, number]
  ) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power),
        side: THREE.DoubleSide,
      })
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  strip("#eaf2ff", 9, [16, 1.1], [0, 11, 3]);
  strip("#eaf2ff", 6, [16, 0.7], [0, 9, -7]);
  strip("#f4ece0", 3, [9, 2.2], [-11, 5, -6]);
  strip("#ffe3bd", 1.8, [1.4, 9], [12, 3, -5]);
  strip("#9cc4ff", 3.5, [1.6, 8], [9, 3, 10]);
  strip("#dfe9f7", 3, [1.2, 7], [-10, 3, 9]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(envScene, 0.015);
  pmrem.dispose();
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.85;

  /* ---------- lights ---------- */
  const key = new THREE.DirectionalLight("#f6f4f0", 3);
  key.position.set(-5, 10, 5);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(lowPower ? 1024 : 2048);
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.camera.far = 26;
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const rim = new THREE.DirectionalLight("#ffd9ac", 0.35);
  rim.position.set(6, 5, -9);
  scene.add(rim);
  const cutLight = new THREE.PointLight("#ffb066", 0, 9, 1.8);
  cutLight.position.set(GATE_X + 0.1, TABLE_Y + 0.3, 0.5);
  scene.add(cutLight);
  const heatLight = new THREE.PointLight("#ff6a1c", 0, 10, 1.7);
  heatLight.position.set(BAR_X, 1.1, BAR_Z - 1.15);
  scene.add(heatLight);

  /* ---------- backdrop ---------- */
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      uniforms: { map: { value: photo } },
      vertexShader: BACKDROP_VERT,
      fragmentShader: BACKDROP_FRAG,
      depthWrite: false,
    })
  );
  backdrop.renderOrder = -10;
  backdrop.frustumCulled = false;
  scene.add(backdrop);

  /* ---------- floor ---------- */
  const floor = new Reflector(new THREE.PlaneGeometry(70, 70), {
    color: "#39424e",
    multisample: 0,
    clipBias: 0.002,
    shader: FLOOR_SHADER,
  });
  const floorMat = floor.material as THREE.ShaderMaterial;
  floorMat.transparent = true;
  floorMat.uniforms.uNoise.value = concreteNoise();
  floorMat.defines = { TAPS: levels[0].taps };
  // on slower devices the reflection refreshes every other frame
  const drawMirror = floor.onBeforeRender;
  floor.onBeforeRender = function (...args) {
    if (!levels[tier].halfRate || frame % 2 === 0) drawMirror.apply(this, args);
  };
  floor.rotation.x = -Math.PI / 2;
  floor.renderOrder = -5;
  scene.add(floor);
  const shadowCatcher = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26),
    new THREE.ShadowMaterial({ opacity: 0.62, color: "#01050b", depthWrite: false })
  );
  shadowCatcher.rotation.x = -Math.PI / 2;
  shadowCatcher.position.y = 0.004;
  shadowCatcher.receiveShadow = true;
  shadowCatcher.renderOrder = -4;
  scene.add(shadowCatcher);

  /* ---------- materials ---------- */
  const bright = rolledSteel({ seed: 11, base: "#aeb9c6", stain: 0.4, rough: 100, grain: 0.7 });
  const mill = rolledSteel({ seed: 23, base: "#a3afbd", stain: 0.7, rough: 118, grain: 0.22 });
  const barTex = rolledSteel({ seed: 41, base: "#a4afbc", stain: 0.5, rough: 92, grain: 0.6 });
  const wraps = coilWraps();
  const wood = timber();

  const coilOuterMat = new THREE.MeshPhysicalMaterial({
    map: bright.map,
    roughnessMap: bright.rough,
    bumpMap: bright.rough,
    bumpScale: 0.25,
    metalness: 1,
    roughness: 0.85,
    anisotropy: 0.55,
  });
  const coilFaceMat = new THREE.MeshPhysicalMaterial({
    map: wraps.map,
    bumpMap: wraps.bump,
    bumpScale: 0.35,
    metalness: 0.95,
    roughness: 0.52,
    anisotropy: 0.35,
    side: THREE.DoubleSide,
  });
  const boreMat = new THREE.MeshStandardMaterial({
    map: mill.map,
    metalness: 0.9,
    roughness: 0.6,
    side: THREE.BackSide,
  });
  const plateMat = new THREE.MeshStandardMaterial({
    map: mill.map,
    roughnessMap: mill.rough,
    bumpMap: mill.rough,
    bumpScale: 0.4,
    metalness: 0.95,
    roughness: 0.95,
  });
  const edgeMat = new THREE.MeshStandardMaterial({
    map: cutEdge(),
    metalness: 0.9,
    roughness: 0.42,
  });
  const barSideMat = new THREE.MeshStandardMaterial({
    map: barTex.map,
    roughnessMap: barTex.rough,
    metalness: 1,
    roughness: 0.9,
    emissive: "#ff4a00",
    emissiveIntensity: 0,
  });
  const barEndMat = new THREE.MeshStandardMaterial({
    map: sawnEnd(),
    metalness: 0.9,
    roughness: 0.38,
    emissive: "#ff6a10",
    emissiveIntensity: 0,
  });
  const strapMat = new THREE.MeshStandardMaterial({
    color: "#1b2330",
    metalness: 0.85,
    roughness: 0.38,
    transparent: true,
  });
  const paintNavy = new THREE.MeshStandardMaterial({
    color: "#17385f",
    metalness: 0.35,
    roughness: 0.48,
  });
  const paintGold = new THREE.MeshStandardMaterial({
    color: "#d9a52e",
    metalness: 0.25,
    roughness: 0.45,
  });
  const rollerMat = new THREE.MeshStandardMaterial({
    map: barTex.map,
    color: "#8f98a4",
    metalness: 1,
    roughness: 0.34,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: "#10161f",
    metalness: 0.7,
    roughness: 0.5,
  });
  const woodMat = new THREE.MeshStandardMaterial({ map: wood, color: "#a39a8e", roughness: 0.9 });

  const add = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material | THREE.Material[],
    x = 0,
    y = 0,
    z = 0
  ) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);

  /* ---------- roller line ---------- */
  const table = new THREE.Group();
  scene.add(table);
  const T0 = -1.55;
  const T1 = 4.5;
  const railZ = WIDTH / 2 + 0.16;
  for (const z of [-railZ, railZ]) {
    add(table, box(T1 - T0, 0.2, 0.09), paintNavy, (T0 + T1) / 2, TABLE_Y - 0.1, z);
    add(table, box(T1 - T0, 0.03, 0.15), paintNavy, (T0 + T1) / 2, TABLE_Y - 0.01, z);
    for (let x = T0 + 0.3; x <= T1; x += 1.35) {
      add(table, box(0.12, TABLE_Y - 0.2, 0.1), paintNavy, x, (TABLE_Y - 0.2) / 2, z);
      add(table, box(0.26, 0.03, 0.22), darkMat, x, 0.015, z);
    }
  }
  const rollers: THREE.Mesh[] = [];
  const rollerGeo = new THREE.CylinderGeometry(0.075, 0.075, railZ * 2 - 0.08, 24);
  rollerGeo.rotateX(Math.PI / 2);
  for (let x = T0 + 0.12; x < T1; x += 0.29) {
    rollers.push(add(table, rollerGeo, rollerMat, x, TABLE_Y - 0.075, 0));
  }

  /* ---------- coil saddle ---------- */
  for (const x of [-0.62, 0.62]) {
    add(scene, box(0.24, 0.26, 1.8), woodMat, COIL_X + x, 0.13, 0);
  }
  add(scene, box(1.95, TABLE_Y - 0.26, 1.62), paintNavy, COIL_X, 0.26 + (TABLE_Y - 0.26) / 2, 0);
  add(scene, box(1.97, 0.06, 1.64), paintGold, COIL_X, TABLE_Y - 0.06, 0);
  const chocks = [-1, 1].map((s) => {
    const c = add(scene, box(0.34, 0.2, 1.2), woodMat, COIL_X + s * 0.6, TABLE_Y + 0.07, 0);
    c.rotation.z = s * 0.5;
    return c;
  });

  /* ---------- cutting gate ---------- */
  for (const z of [-railZ - 0.16, railZ + 0.16]) {
    add(scene, box(0.24, 1.55, 0.16), paintGold, GATE_X, 0.775, z);
    add(scene, box(0.44, 0.05, 0.34), darkMat, GATE_X, 0.025, z);
  }
  add(scene, box(0.3, 0.24, railZ * 2 + 0.5), paintGold, GATE_X, 1.55, 0);
  add(scene, box(0.32, 0.07, railZ * 2 + 0.2), darkMat, GATE_X, 1.4, 0);
  const head = add(scene, box(0.2, 0.34, 0.24), darkMat, GATE_X, 1.25, 0);
  const nozzle = add(scene, new THREE.CylinderGeometry(0.05, 0.018, 0.22, 20), rollerMat, GATE_X, 0.98, 0);
  const beamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color("#ffd9a0").multiplyScalar(3),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.22, 10), beamMat);
  scene.add(beam);
  const kerf = new THREE.Mesh(box(0.022, 0.012, WIDTH), beamMat);
  kerf.position.set(GATE_X, TABLE_Y + PLATE_T, 0);
  scene.add(kerf);

  /* ---------- coil ---------- */
  const coil = new THREE.Group();
  scene.add(coil);
  const outerGeo = new THREE.CylinderGeometry(1, 1, WIDTH, 128, 1, true);
  outerGeo.rotateX(Math.PI / 2);
  // streaks in the sheet run around the coil
  const outer = add(coil, outerGeo, coilOuterMat);
  const boreGeo = new THREE.CylinderGeometry(BORE_R, BORE_R, WIDTH, 64, 1, true);
  boreGeo.rotateX(Math.PI / 2);
  add(coil, boreGeo, boreMat);

  const jitter = rng(9);
  const FACE_STEPS = 70;
  const profile = Array.from({ length: FACE_STEPS }, (_, i) => {
    const r = lerp(BORE_R, COIL_R, i / (FACE_STEPS - 1));
    const edge = i === 0 || i === FACE_STEPS - 1;
    return new THREE.Vector2(r, edge ? 0 : (jitter() - 0.5) * 0.02);
  });
  const faceGeo = new THREE.LatheGeometry(profile, 128);
  faceGeo.rotateX(Math.PI / 2);
  const faceBase = Float32Array.from(faceGeo.attributes.position.array);
  add(coil, faceGeo, coilFaceMat, 0, 0, WIDTH / 2);
  add(coil, faceGeo, coilFaceMat, 0, 0, -WIDTH / 2);

  const strapGeo = new THREE.CylinderGeometry(COIL_R + 0.007, COIL_R + 0.007, 0.05, 128, 1, true);
  strapGeo.rotateX(Math.PI / 2);
  const straps = [-0.4, 0, 0.4].map((z) => add(coil, strapGeo, strapMat, 0, 0, z));

  let lastR = -1;
  const setCoilRadius = (r: number) => {
    if (Math.abs(r - lastR) < 0.0005) return;
    lastR = r;
    outer.scale.set(r, r, 1);
    const pos = faceGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const bx = faceBase[i * 3];
      const by = faceBase[i * 3 + 1];
      const br = Math.hypot(bx, by) || 1;
      const k = (BORE_R + ((br - BORE_R) / (COIL_R - BORE_R)) * (r - BORE_R)) / br;
      pos.setXY(i, bx * k, by * k);
    }
    pos.needsUpdate = true;
  };

  /* ---------- strip and plates ---------- */
  const plateMats = [edgeMat, edgeMat, plateMat, plateMat, edgeMat, edgeMat];
  const sheet = add(scene, box(1, PLATE_T, WIDTH), plateMats);
  const plateGeo = box(PLATE_L, PLATE_T, WIDTH);
  const markGeo = new THREE.PlaneGeometry(0.82, 0.41);
  markGeo.rotateX(-Math.PI / 2);
  const plates = Array.from({ length: PLATES }, (_, i) => {
    const m = add(scene, plateGeo, plateMats);
    const mark = new THREE.Mesh(
      markGeo,
      new THREE.MeshStandardMaterial({
        map: stencil(GRADES[i]),
        transparent: true,
        opacity: 0,
        roughness: 0.8,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      })
    );
    mark.position.set(0, PLATE_T / 2 + 0.002, 0.2);
    m.add(mark);
    return { mesh: m, mark: mark.material };
  });
  const spacerGeo = box(0.1, 0.09, WIDTH * 0.96);
  const spacers = Array.from({ length: PLATES }, () =>
    [-0.3, 0.3].map((dx) => add(scene, spacerGeo, woodMat, STACK_X + dx))
  );

  /* ---------- round bars: 19 in a hexagonal bundle ---------- */
  const barGeo = new THREE.CylinderGeometry(BAR_R, BAR_R, BAR_LEN, 40);
  // streaks run along the bar
  const uv = barGeo.attributes.uv;
  const sideCount = 41 * 2;
  for (let i = 0; i < sideCount; i++) uv.setXY(i, uv.getY(i), uv.getX(i));
  barGeo.rotateZ(Math.PI / 2);
  const pitch = BAR_R * 2.02;
  const bars: { mesh: THREE.Mesh; delay: number }[] = [];
  const hex = new THREE.Vector2(BAR_Z, 0.14 + BAR_R + 2 * pitch * 0.866);
  const barRand = rng(63);
  for (let row = -2; row <= 2; row++) {
    const n = 5 - Math.abs(row);
    for (let i = 0; i < n; i++) {
      const m = add(
        scene,
        barGeo,
        [barSideMat, barEndMat, barEndMat],
        0,
        hex.y + row * pitch * 0.866,
        hex.x + (i - (n - 1) / 2) * pitch
      );
      m.rotation.x = barRand() * 6;
      bars.push({ mesh: m, delay: (row + 2) * 0.012 + barRand() * 0.008 });
    }
  }
  const barBlocks = [-1.1, 1.1].map((dx) =>
    add(scene, box(0.18, 0.14, 1.35), woodMat, BAR_X + dx, 0.07, BAR_Z)
  );
  // outline around the six corner bars: an arc at each corner, straight between
  const hull = Array.from({ length: 6 * 5 }, (_, i) => {
    const corner = (Math.floor(i / 5) / 6) * Math.PI * 2;
    const a = corner + ((i % 5) / 4 - 0.5) * (Math.PI / 3);
    const r = BAR_R + 0.01;
    return new THREE.Vector3(
      0,
      Math.sin(corner) * 2 * pitch + Math.sin(a) * r,
      Math.cos(corner) * 2 * pitch + Math.cos(a) * r
    );
  });
  const barStrapGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hull, true, "centripetal"), 180, 0.014, 6, true);
  const barStrapMat = strapMat.clone();
  const barStraps = [-0.95, -0.87, 0.87, 0.95].map((dx) =>
    add(scene, barStrapGeo, barStrapMat, BAR_X + dx, hex.y, hex.x)
  );

  /* ---------- sparks ---------- */
  const SPARKS = lowPower ? 140 : 320;
  const sr = rng(1234);
  const sparkSeed = Array.from({ length: SPARKS }, () => ({
    t: sr(),
    life: 0.35 + sr() * 0.75,
    vx: 0.6 + sr() * 3.4,
    vy: 0.4 + sr() * 2.9,
    vz: (sr() - 0.4) * 3.2,
  }));
  const sparkGeo = new THREE.BufferGeometry();
  const sparkPos = new Float32Array(SPARKS * 6);
  const sparkCol = new Float32Array(SPARKS * 6);
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute("color", new THREE.BufferAttribute(sparkCol, 3));
  const sparks = new THREE.LineSegments(
    sparkGeo,
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  sparks.frustumCulled = false;
  scene.add(sparks);

  /* ---------- dust and light shafts ---------- */
  const DUST = lowPower ? 90 : 220;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (sr() - 0.5) * 16;
    dustPos[i * 3 + 1] = sr() * 5;
    dustPos[i * 3 + 2] = -4 + sr() * 9;
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: softDot(),
      color: "#ffdca6",
      size: 0.035,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(dust);

  const shaftMat = new THREE.MeshBasicMaterial({
    map: lightShaft(),
    color: "#ffcf8a",
    transparent: true,
    opacity: 0.1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const shafts = [-5, -1.5, 2.2, 6].map((x, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5 + (i % 2) * 0.9, 10), shaftMat);
    m.position.set(x, 4, -4 - i * 0.7);
    m.rotation.z = 0.5;
    scene.add(m);
    return m;
  });

  /* ---------- post ---------- */
  const target = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
  });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.26, 0.5, 1.25);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const fxaa = new FXAAPass();
  composer.addPass(fxaa);

  let width = 1;
  let height = 1;
  let late = 0;
  const applyQuality = () => {
    const q = levels[tier];
    const dpr = Math.min(window.devicePixelRatio || 1, q.maxDpr);
    for (const t of [composer.renderTarget1, composer.renderTarget2]) {
      if (t.samples !== q.samples) {
        t.samples = q.samples;
        t.dispose();
      }
    }
    fxaa.enabled = q.samples === 0;
    if (floorMat.defines.TAPS !== q.taps) {
      floorMat.defines.TAPS = q.taps;
      floorMat.needsUpdate = true;
    }
    floor.getRenderTarget().setSize(q.mirror, q.mirror);
    renderer.shadowMap.autoUpdate = !q.halfRate;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    composer.setPixelRatio(dpr);
    composer.setSize(width, height);
    bloom.setSize(width * dpr * q.bloomScale, height * dpr * q.bloomScale);
  };

  let p = -1;
  let time = 0;
  const look = new THREE.Vector3();
  const right = new THREE.Vector3();
  const forward = new THREE.Vector3();

  function placeCamera() {
    const s = shotAt(p);
    const aspect = width / height;
    const wide = aspect > 1.1;
    const tan = Math.tan((FOV * Math.PI) / 360);
    const need = wide ? s.w / 0.52 : s.w * 0.72;
    const R = Math.max(need / (2 * tan * aspect), 5);
    const visW = 2 * tan * aspect * R;
    const visH = 2 * tan * R;

    right.set(Math.cos(s.az), 0, -Math.sin(s.az));
    look.set(s.x, s.y, 0).addScaledVector(right, wide ? -visW * 0.23 : 0);
    // on phones, sit lower while the stage above also carries buttons
    const buttons = 1 - seg(p, 0.12, 0.2) + seg(p, 0.84, 0.92);
    look.y += visH * (wide ? 0.045 : 0.12 + buttons * 0.075);
    const drift = Math.sin(time * 0.35) * 0.012;
    const az = s.az + drift;
    camera.position.set(
      look.x + Math.sin(az) * Math.cos(s.el) * R,
      look.y + Math.sin(s.el) * R,
      look.z + Math.cos(az) * Math.cos(s.el) * R
    );
    camera.lookAt(look);
    camera.updateMatrixWorld();

    // the photo hangs far behind, with its horizon held at eye level
    const D = 70;
    const photoAspect = 16 / 9;
    const w = Math.max(2 * tan * aspect * D * 1.42, 2 * tan * D * 1.12 * photoAspect);
    const h = w / photoAspect;
    forward.set(-Math.sin(az), 0, -Math.cos(az));
    backdrop.scale.set(w, h, 1);
    backdrop.position
      .copy(camera.position)
      .addScaledVector(forward, D)
      .addScaledVector(right, az * 0.26 * 2 * tan * aspect * D - (wide ? 0 : w * 0.16));
    backdrop.position.y = camera.position.y + h * 0.036;
    backdrop.rotation.y = az;
  }

  function animate() {
    const uB = clamp((p - 0.16) / 0.25);
    const uC = seg(p, 0.42, 0.56);
    const uD = seg(p, 0.64, 0.75);

    /* feed: negative while the strip head travels to the gate */
    const total = PLATES * PLATE_L;
    const feed = lerp(GATE_X < COIL_X ? 0 : COIL_X - GATE_X, total, smooth(uB));
    const fed = feed - (COIL_X - GATE_X);
    const r = lerp(COIL_R, COIL_R_END, fed / (total - (COIL_X - GATE_X)));
    setCoilRadius(r);
    coil.position.set(COIL_X, TABLE_Y + r, 0);
    coil.rotation.z = fed / r;
    strapMat.opacity = 1 - seg(p, 0.13, 0.17);
    for (const s of straps) s.visible = strapMat.opacity > 0.01;
    const off = seg(p, 0.13, 0.17);
    chocks.forEach((c, i) => {
      c.position.x = COIL_X + (i ? 1 : -1) * lerp(0.6, 0.8, off);
      c.visible = off < 0.99;
      c.scale.setScalar(Math.max(1 - off, 0.001));
    });
    for (const m of rollers) m.rotation.z = -fed / 0.075;

    /* plates coming off the strip */
    let head0 = GATE_X + feed;
    for (let i = 0; i < PLATES; i++) {
      const { mesh, mark } = plates[i];
      const xr = GATE_X + feed - i * PLATE_L;
      mesh.visible = xr > GATE_X + 0.0005;
      for (const s of spacers[i]) {
        s.visible = uD > 0.3;
        s.scale.y = Math.max(seg(uD, 0.3, 0.8), 0.001);
        s.position.y = TABLE_Y + 0.045 + i * (PLATE_T + 0.09);
      }
      if (!mesh.visible) continue;
      head0 = xr - PLATE_L;
      // each finished cut pushes the plates ahead of it further along
      let gap = 0;
      for (let k = i; k < PLATES; k++) gap += clamp((feed - (k + 1) * PLATE_L) / 0.25) * CUT_GAP;
      if (i < PLATES) gap += uC > 0 ? CUT_GAP * uC : 0;

      const e = smooth(clamp(uC * 1.5 - i * 0.1));
      const float = Math.sin(time * 0.9 + i * 1.3) * 0.018 * e * (1 - uD);
      const flatY = TABLE_Y + PLATE_T / 2;
      const layerY = TABLE_Y + 0.42 + i * 0.5;
      const stackY = TABLE_Y + 0.09 + PLATE_T / 2 + i * (PLATE_T + 0.09);
      const arc = Math.sin(e * Math.PI) * 0.25;
      const d = smooth(clamp(uD * 1.4 - i * 0.1));
      mesh.position.set(
        lerp(xr - PLATE_L / 2 + gap, STACK_X, e),
        lerp(lerp(flatY, layerY, e) + arc, stackY, d) + float,
        0
      );
      mesh.rotation.set(0, lerp(((i - 2) * 0.17 + lerp(-0.9, 0.35, clamp((p - 0.42) / 0.22))) * e, 0, d), lerp(0.05 * e * (i % 2 ? 1 : -1), 0, d));
      mesh.scale.setScalar(1);
      mark.opacity = e;
    }
    const from = COIL_X;
    const len = Math.max(head0 - from, 0.001);
    sheet.visible = len > 0.01;
    sheet.scale.x = len;
    sheet.position.set(from + len / 2, TABLE_Y + PLATE_T / 2, 0);

    /* cutter */
    const cutting = uB > 0.27 && uB < 0.995 ? 1 : 0;
    const sweep = Math.sin(time * 3.2) * (WIDTH / 2 - 0.08);
    head.position.z = nozzle.position.z = beam.position.z = sweep;
    beam.position.set(GATE_X, TABLE_Y + PLATE_T + 0.13, sweep);
    const flicker = 0.75 + 0.25 * Math.sin(time * 61) * Math.sin(time * 37);
    beamMat.opacity = cutting * flicker;
    beam.visible = kerf.visible = cutting > 0;
    cutLight.intensity = cutting * 9 * flicker;
    cutLight.position.z = sweep;
    sparks.visible = cutting > 0;
    if (cutting) {
      for (let i = 0; i < SPARKS; i++) {
        const s = sparkSeed[i];
        const t = ((time / s.life + s.t) % 1) * s.life;
        for (let k = 0; k < 2; k++) {
          const q = Math.max(t - k * 0.035, 0);
          const o = i * 6 + k * 3;
          let y = TABLE_Y + PLATE_T + s.vy * q - 4.9 * q * q;
          if (y < 0.02) y = 0.02 + Math.abs(y) * 0.25;
          sparkPos[o] = GATE_X + s.vx * q;
          sparkPos[o + 1] = y;
          sparkPos[o + 2] = sweep + s.vz * q;
          const f = (1 - t / s.life) * (k ? 0.5 : 4);
          sparkCol[o] = f;
          sparkCol[o + 1] = f * 0.55;
          sparkCol[o + 2] = f * 0.16;
        }
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkGeo.attributes.color.needsUpdate = true;
    }

    /* bars arrive red-hot, then cool to steel */
    const heat = 1 - seg(p, 0.755, 0.835);
    let arrived = 0;
    for (const b of bars) {
      const t = 1 - Math.pow(1 - clamp((p - 0.645 - b.delay) / 0.095), 3);
      b.mesh.visible = t > 0.001;
      b.mesh.position.x = lerp(15, BAR_X, t);
      arrived = Math.max(arrived, t);
    }
    const hot = heat * heat;
    barSideMat.emissiveIntensity = hot * 1.05;
    barSideMat.envMapIntensity = barEndMat.envMapIntensity = lerp(1, 0.12, hot);
    barSideMat.color.setScalar(lerp(1, 0.25, hot));
    barEndMat.emissiveIntensity = hot * 1.7;
    heatLight.intensity = hot * arrived * 3;
    floorMat.uniforms.uHeat.value = hot * arrived;
    const tie = seg(p, 0.8, 0.85);
    barStrapMat.opacity = tie;
    for (const s of barStraps) s.visible = tie > 0.01;
    for (const b of barBlocks) b.visible = arrived > 0.02;

    dust.position.y = Math.sin(time * 0.12) * 0.3;
    dust.position.x = Math.sin(time * 0.07) * 0.6;
    shaftMat.opacity = 0.085 + Math.sin(time * 0.4) * 0.015;
    for (const s of shafts) s.rotation.y = camera.rotation.y * 0.6;
  }

  function draw() {
    frame++;
    if (levels[tier].halfRate) renderer.shadowMap.needsUpdate = frame % 2 === 0;
    placeCamera();
    animate();
    composer.render();
  }

  return {
    resize(w, h) {
      width = Math.max(w, 1);
      height = Math.max(h, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      applyQuality();
    },
    calibrate() {
      const gl = renderer.getContext();
      const px = new Uint8Array(4);
      // reading a pixel back waits for the GPU, so this times the real work
      const time = () => {
        const t0 = performance.now();
        draw();
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        return performance.now() - t0;
      };
      p = 0;
      for (;;) {
        time(); // compiles shaders, not representative
        time();
        const cost = Math.min(time(), time(), time());
        if (cost < 27 || tier === levels.length - 1) break;
        // far too slow: skip a level instead of testing each one
        tier = Math.min(tier + (cost > 75 ? 2 : 1), levels.length - 1);
        applyQuality();
      }
      p = -1;
    },
    render(progress, dt) {
      time += Math.min(dt, 0.1);
      p = p < 0 ? progress : p + (progress - p) * (1 - Math.exp(-7 * dt));
      draw();

      // very long gaps mean a throttled tab, not a slow device
      late = dt > 0.045 && dt < 0.3 ? late + 1 : Math.max(0, late - 0.5);
      if (late > 40 && tier < levels.length - 1) {
        tier++;
        late = 0;
        applyQuality();
      }
    },
    dispose() {
      const seen = new Set<{ dispose(): void }>();
      for (const root of [scene, envScene]) {
        root.traverse((o) => {
          const m = o as THREE.Mesh;
          if (m.geometry) seen.add(m.geometry);
          for (const mat of [m.material].flat()) {
            if (!mat) continue;
            seen.add(mat);
            for (const v of Object.values(mat)) if (v instanceof THREE.Texture) seen.add(v);
          }
        });
      }
      seen.forEach((d) => d.dispose());
      floor.dispose();
      envTarget.dispose();
      photo.dispose();
      composer.passes.forEach((pass) => pass.dispose());
      composer.dispose();
      renderer.dispose();
    },
  };
}
