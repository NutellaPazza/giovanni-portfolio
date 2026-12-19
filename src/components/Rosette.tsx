import { useEffect, useRef } from "react";
import type { Rosette as RosetteData } from "../types";
import { createLoop, easeOut, hasPointer, prefersStill } from "../lib/motion";

/**
 * A guilloche, the interlaced rosette printed on banknotes. Every ring of it repeats the same
 * number of folds, and that number always counts something in the work it belongs to.
 * It draws itself when it first comes into view and turns slowly while hovered.
 */
type Ring = { strands: number; at: (angle: number, folds: number, strand: number) => [radius: number, twist: number] };

const TAU = Math.PI * 2;
const wave = (radius: number, depth: number, strands: number): Ring => ({
  strands,
  at: (a, n, s) => {
    const phase = s * TAU;
    return [radius + depth * Math.sin(a * n + phase) * (0.72 + 0.28 * Math.cos((a * n) / 2 + phase * 2)), 0];
  },
});
const loops = (radius: number, size: number, strands: number): Ring => ({
  strands,
  at: (a, n, s) => {
    const b = a * n + s * TAU;
    return [radius + size * Math.cos(b), (size / radius) * Math.sin(b) * 1.15];
  },
});

const CUTS: Record<RosetteData["cut"], Ring[]> = {
  woven: [wave(0.3, 0.17, 9), wave(0.62, 0.2, 13), wave(0.86, 0.1, 7)],
  petals: [
    { strands: 15, at: (a, n, s) => [0.16 + 0.82 * Math.abs(Math.cos((a * n) / 2 + (s - 0.5) * 1.9)) ** 0.8 * (0.55 + 0.45 * s), 0] },
    wave(0.15, 0.06, 5),
  ],
  lace: [loops(0.78, 0.2, 5), loops(0.44, 0.17, 4), wave(0.2, 0.07, 6)],
  shell: [{ strands: 17, at: (a, n, s) => [0.12 + 0.86 * s + 0.07 * s * Math.sin(a * n + s * 5), 0] }, loops(0.9, 0.08, 2)],
};

export function Rosette({ data, className = "" }: { data: RosetteData; className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = prefersStill();
    let drawn = still ? 1 : 0;
    let start = 0;
    let turn = 0;
    let hovering = false;
    let size = 0;

    const paint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = size / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.translate(r, r);
      ctx.strokeStyle = getComputedStyle(canvas).color;
      ctx.lineWidth = Math.max(0.6, size / 520);
      const steps = Math.max(360, data.folds * 40);
      const end = Math.round(steps * easeOut(drawn));
      CUTS[data.cut].forEach((ring, k) => {
        const spin = turn * (k % 2 ? -1 : 1);
        for (let strand = 0; strand < ring.strands; strand += 1) {
          ctx.beginPath();
          for (let i = 0; i <= end; i += 1) {
            const a = (i / steps) * TAU;
            const [radius, twist] = ring.at(a, data.folds, strand / ring.strands);
            const d = radius * r * 0.97;
            ctx.lineTo(Math.cos(a + spin + twist) * d, Math.sin(a + spin + twist) * d);
          }
          ctx.stroke();
        }
      });
    };

    const loop = createLoop((now) => {
      if (!start) start = now;
      drawn = Math.min(1, (now - start) / 1700);
      if (hovering) turn += 0.0022;
      paint();
      return drawn < 1 || hovering;
    });

    const resize = new ResizeObserver(() => {
      size = canvas.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(size * dpr);
      paint();
    });
    resize.observe(canvas);

    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      if (!still) loop.wake();
    });
    seen.observe(canvas);

    const host = canvas.closest<HTMLElement>("[data-spin]") ?? canvas;
    const enter = () => {
      hovering = true;
      loop.wake();
    };
    const leave = () => {
      hovering = false;
    };
    if (!still && hasPointer()) {
      host.addEventListener("pointerenter", enter);
      host.addEventListener("pointerleave", leave);
    }
    return () => {
      loop.stop();
      resize.disconnect();
      seen.disconnect();
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
    };
  }, [data]);

  return <canvas ref={ref} className={`rosette ${className}`} role="img" aria-label={data.meaning} title={data.meaning} />;
}
