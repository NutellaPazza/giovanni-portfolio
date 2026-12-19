export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Where v sits between a and b, clamped to 0..1. Every beat of the home stage is written in it. */
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasPointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

/**
 * Runs `frame` once per animation frame while it keeps returning true, then sleeps until
 * the next wake(). Nothing on the page animates in the background.
 */
export function createLoop(frame: (now: number) => boolean) {
  let id = 0;
  const tick = (now: number) => {
    id = frame(now) ? requestAnimationFrame(tick) : 0;
  };
  return {
    wake: () => {
      if (!id) id = requestAnimationFrame(tick);
    },
    stop: () => {
      cancelAnimationFrame(id);
      id = 0;
    },
  };
}
