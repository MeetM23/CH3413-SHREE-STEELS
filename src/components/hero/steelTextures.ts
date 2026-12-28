import * as THREE from "three";

/** Deterministic random so the steel looks the same on every visit. */
export function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, x: c.getContext("2d")! };
}

function toTexture(c: HTMLCanvasElement, srgb: boolean) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

interface SheetOptions {
  seed: number;
  base: string;
  /** 0..1, amount of mill-scale staining */
  stain: number;
  /** average roughness, 0..255 */
  rough: number;
  /** 0..1, strength of the rolling streaks */
  grain: number;
}

/** Rolled sheet: fine streaks along U, plus soft mill-scale stains. */
export function rolledSteel({ seed, base, stain, rough, grain }: SheetOptions) {
  const W = 1024;
  const H = 512;
  const r = rng(seed);
  const col = canvas(W, H);
  const rgh = canvas(W, H);

  col.x.fillStyle = base;
  col.x.fillRect(0, 0, W, H);
  rgh.x.fillStyle = `rgb(${rough},${rough},${rough})`;
  rgh.x.fillRect(0, 0, W, H);

  const tints = ["40,52,72", "62,66,74", "24,30,40", "170,182,196"];
  for (let i = 0; i < 90; i++) {
    const cx = r() * W;
    const cy = r() * H;
    const rad = 30 + r() * 130;
    const a = stain * (0.08 + r() * 0.22);
    const paint = (x: CanvasRenderingContext2D, rgb: string) => {
      x.save();
      x.translate(cx, cy);
      x.scale(2.6, 0.7);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, rad);
      g.addColorStop(0, `rgba(${rgb},${a})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      x.fillStyle = g;
      x.fillRect(-rad, -rad, rad * 2, rad * 2);
      x.restore();
    };
    paint(col.x, tints[Math.floor(r() * tints.length)]);
    paint(rgh.x, r() > 0.5 ? "255,255,255" : "0,0,0");
  }

  for (let i = 0; i < 2600; i++) {
    const y = r() * H;
    const start = r() * W;
    const len = 120 + r() * 900;
    const light = r() > 0.5;
    const a = (0.02 + r() * 0.09) * grain;
    const v = light ? 255 : 0;
    for (const x of [col.x, rgh.x]) {
      x.fillStyle = `rgba(${v},${v},${v},${a})`;
      x.fillRect(start, y, len, 0.6 + r() * 0.9);
      if (start + len > W) x.fillRect(0, y, start + len - W, 1);
    }
  }
  return { map: toTexture(col.c, true), rough: toTexture(rgh.c, false) };
}

/** Edge-on view of hundreds of coil wraps. U runs around, V runs outward. */
export function coilWraps() {
  const W = 512;
  const H = 1024;
  const r = rng(77);
  const col = canvas(W, H);
  const bmp = canvas(W, H);
  let y = 0;
  while (y < H) {
    const t = 3 + r() * 5;
    const v = 88 + r() * 85;
    col.x.fillStyle = `rgb(${v * 0.95},${v},${v * 1.07})`;
    col.x.fillRect(0, y, W, t);
    col.x.fillStyle = `rgba(4,8,14,${0.55 + r() * 0.4})`;
    col.x.fillRect(0, y, W, 1.3);
    const b = 90 + r() * 165;
    bmp.x.fillStyle = `rgb(${b},${b},${b})`;
    bmp.x.fillRect(0, y, W, t);
    bmp.x.fillStyle = "#000";
    bmp.x.fillRect(0, y, W, 1.3);
    y += t;
  }
  // nicks and scuffs so the rings are not perfectly even
  for (let i = 0; i < 700; i++) {
    const v = r() > 0.5 ? 255 : 0;
    col.x.fillStyle = `rgba(${v},${v},${v},${r() * 0.16})`;
    col.x.fillRect(r() * W, r() * H, 8 + r() * 90, 1 + r() * 4);
  }
  return { map: toTexture(col.c, true), bump: toTexture(bmp.c, false) };
}

/** Flame-cut plate edge: vertical drag lines. */
export function cutEdge() {
  const { c, x } = canvas(1024, 64);
  const r = rng(31);
  x.fillStyle = "#8d98a6";
  x.fillRect(0, 0, 1024, 64);
  for (let i = 0; i < 1024; i += 2) {
    const v = r() > 0.5 ? 230 : 10;
    x.fillStyle = `rgba(${v},${v},${v},${r() * 0.1})`;
    x.fillRect(i, 0, 2, 64);
  }
  x.fillStyle = "rgba(235,240,248,0.55)";
  x.fillRect(0, 0, 1024, 5);
  return toTexture(c, true);
}

/** Saw-cut end of a round bar. */
export function sawnEnd() {
  const { c, x } = canvas(256, 256);
  const r = rng(12);
  x.fillStyle = "#a9b2bd";
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) {
    const v = r() > 0.5 ? 255 : 30;
    x.strokeStyle = `rgba(${v},${v},${v},${r() * 0.3})`;
    x.lineWidth = 0.6 + r();
    x.beginPath();
    x.arc(-160, 128 + (r() - 0.5) * 60, 160 + r() * 270, -1, 1);
    x.stroke();
  }
  return toTexture(c, true);
}

export function timber() {
  const { c, x } = canvas(512, 128);
  const r = rng(5);
  x.fillStyle = "#8a6238";
  x.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 420; i++) {
    x.fillStyle =
      r() > 0.4 ? `rgba(48,28,12,${r() * 0.3})` : `rgba(214,170,112,${r() * 0.2})`;
    x.fillRect(r() * 512 - 100, r() * 128, 80 + r() * 400, 0.8 + r() * 2);
  }
  return toTexture(c, true);
}

/** White stencil paint, as mills mark their plates. */
export function stencil(grade: string) {
  const { c, x } = canvas(1024, 512);
  x.fillStyle = "rgba(238,242,247,0.9)";
  x.textAlign = "center";
  x.font = "800 104px Montserrat, Arial, sans-serif";
  x.fillText("SHREE STEELS", 512, 220);
  x.font = "700 78px Montserrat, Arial, sans-serif";
  x.fillText(grade, 512, 335);
  const r = rng(grade.length * 97 + 3);
  x.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 900; i++) {
    x.fillStyle = `rgba(0,0,0,${r() * 0.7})`;
    x.fillRect(r() * 1024, r() * 512, 2 + r() * 26, 1 + r() * 2);
  }
  return toTexture(c, true);
}

/** Soft round sprite for airborne dust. */
export function softDot() {
  const { c, x } = canvas(64, 64);
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return toTexture(c, false);
}

/** Slanted beam of light: bright at the top, gone at the floor. */
export function lightShaft() {
  const { c, x } = canvas(128, 256);
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 256);
  x.globalCompositeOperation = "destination-in";
  const e = x.createLinearGradient(0, 0, 128, 0);
  e.addColorStop(0, "rgba(0,0,0,0)");
  e.addColorStop(0.5, "rgba(0,0,0,1)");
  e.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = e;
  x.fillRect(0, 0, 128, 256);
  return toTexture(c, true);
}

/** Tileable cloudy noise: R holds broad patches, G holds fine grit. */
export function concreteNoise() {
  const N = 512;
  const r = rng(88);
  const lattice = (cells: number) => {
    const g = Array.from({ length: cells * cells }, () => r());
    return (x: number, y: number) => {
      const u = (x / N) * cells;
      const v = (y / N) * cells;
      const i = Math.floor(u);
      const j = Math.floor(v);
      const ease = (t: number) => t * t * (3 - 2 * t);
      const a = ease(u - i);
      const b = ease(v - j);
      const at = (p: number, q: number) => g[(q % cells) * cells + (p % cells)];
      return (
        (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) +
        (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
      );
    };
  };
  const broad = [lattice(8), lattice(17), lattice(37)];
  const grit = [lattice(32), lattice(71), lattice(149)];
  const { c, x } = canvas(N, N);
  const img = x.createImageData(N, N);
  const mix = (o: ((x: number, y: number) => number)[], px: number, py: number) =>
    255 * (o[0](px, py) * 0.55 + o[1](px, py) * 0.29 + o[2](px, py) * 0.16);
  for (let py = 0; py < N; py++) {
    for (let px = 0; px < N; px++) {
      const k = (py * N + px) * 4;
      img.data[k] = mix(broad, px, py);
      img.data[k + 1] = mix(grit, px, py);
      img.data[k + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0);
  return toTexture(c, false);
}
