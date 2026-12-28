"use client";

import { useEffect, useRef, useState } from "react";
import { TextureLoader } from "three";
import type { MotionValue } from "framer-motion";
import { createSteelWorld, type SteelWorld } from "./steelWorld";

export default function SteelScene({
  progress,
  active,
  backdrop,
}: {
  progress: MotionValue<number>;
  active: boolean;
  backdrop: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    // a fresh canvas per mount: a disposed WebGL context cannot be reused
    const canvas = document.createElement("canvas");
    canvas.className = "block h-full w-full";
    el.appendChild(canvas);

    let world: SteelWorld | null = null;
    let raf = 0;
    let last = 0;
    let cancelled = false;
    let observer: ResizeObserver | null = null;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.5);
      last = now;
      if (activeRef.current) world?.render(progress.get(), dt);
    };

    const lowPower = window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches;

    new TextureLoader()
      // a phone shows only a narrow slice of the photo, so it gets the sharp copy
      .loadAsync(lowPower ? backdrop.replace(".webp", "-sharp.webp") : backdrop)
      .then((photo) => {
        if (cancelled) return photo.dispose();
        const w = createSteelWorld(canvas, photo, lowPower);
        world = w;
        w.resize(el.clientWidth, el.clientHeight);
        w.calibrate();
        observer = new ResizeObserver(() => w.resize(el.clientWidth, el.clientHeight));
        observer.observe(el);
        last = performance.now();
        raf = requestAnimationFrame(tick);
        setReady(true);
      })
      // the still photo behind the canvas stays visible if 3D cannot start
      .catch((err) => console.error("Hero scene could not start", err));

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
      world?.dispose();
      canvas.remove();
    };
  }, [progress, backdrop]);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className={`h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
