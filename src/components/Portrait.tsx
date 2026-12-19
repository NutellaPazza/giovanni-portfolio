import { useEffect, useRef } from "react";
import { createLoop, hasPointer, loadImage, prefersStill } from "../lib/motion";

/**
 * The portrait with a lens: under the cursor the photo is reset in microprint, the tiny text
 * hidden in banknote lines. The words are his; the darkness of each letter is the photo's.
 */
const WORDS = "GIOVANNI DE STASIO MARKETS TRADING SYSTEMS APPS BOCCONI MILANO VANTEDGE IMC PROSPERITY ";
const CELL_W = 4.8;
const CELL_H = 6.6;
const RADIUS = 104;
const SRC = "/photos/portrait.webp";

export function Portrait({ className = "" }: { className?: string }) {
  const figureRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const figure = figureRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!figure || !canvas || !ctx || prefersStill() || !hasPointer()) return;

    let photo: HTMLImageElement | null = null;
    let cols = 0;
    let rows = 0;
    let dark = new Float32Array(0);
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sample = () => {
      width = figure.clientWidth;
      height = figure.clientHeight;
      if (!photo || !width) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = Math.ceil(width / CELL_W);
      rows = Math.ceil(height / CELL_H);
      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const s = small.getContext("2d", { willReadFrequently: true });
      if (!s) return;
      const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
      const w = width / scale;
      const h = height / scale;
      s.drawImage(photo, (photo.naturalWidth - w) / 2, (photo.naturalHeight - h) / 2, w, h, 0, 0, cols, rows);
      const px = s.getImageData(0, 0, cols, rows).data;
      const light = Float32Array.from({ length: cols * rows }, (_, i) => px[i * 4 + 1]);
      // Skin sits in the middle greys; stretch them so the face reads through the words.
      dark = light.map((v) => 1 - Math.min(1, Math.max(0, (v - 28) / 150)));
    };

    let target = { x: 0, y: 0 };
    let lens = { x: 0, y: 0, r: 0 };
    let want = 0;

    const loop = createLoop(() => {
      lens.x += (target.x - lens.x) * 0.24;
      lens.y += (target.y - lens.y) * 0.24;
      lens.r += (want - lens.r) * 0.2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (lens.r > 1) {
        const css = getComputedStyle(figure);
        ctx.save();
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
        ctx.fillStyle = css.getPropertyValue("--paper");
        ctx.fill();
        ctx.strokeStyle = ctx.fillStyle = css.getPropertyValue("--ink");
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.clip();
        ctx.font = `800 ${CELL_H + 1}px "Mona Sans Variable", sans-serif`;
        ctx.textBaseline = "top";
        const c0 = Math.max(0, Math.floor((lens.x - lens.r) / CELL_W));
        const c1 = Math.min(cols, Math.ceil((lens.x + lens.r) / CELL_W));
        const r0 = Math.max(0, Math.floor((lens.y - lens.r) / CELL_H));
        const r1 = Math.min(rows, Math.ceil((lens.y + lens.r) / CELL_H));
        for (let r = r0; r < r1; r += 1) {
          for (let c = c0; c < c1; c += 1) {
            ctx.globalAlpha = Math.min(1, Math.max(0.05, dark[r * cols + c] ** 1.7));
            ctx.fillText(WORDS[(r * 37 + c) % WORDS.length], c * CELL_W, r * CELL_H);
          }
        }
        ctx.restore();
      }
      const moving = Math.abs(target.x - lens.x) + Math.abs(target.y - lens.y) + Math.abs(want - lens.r);
      return moving > 0.4;
    });

    const move = (event: PointerEvent) => {
      const box = figure.getBoundingClientRect();
      target = { x: event.clientX - box.left, y: event.clientY - box.top };
      if (lens.r < 1) lens = { ...target, r: lens.r };
      want = RADIUS;
      loop.wake();
    };
    const leave = () => {
      want = 0;
      loop.wake();
    };

    loadImage(SRC).then((image) => {
      photo = image;
      sample();
    }, () => undefined);
    const resize = new ResizeObserver(sample);
    resize.observe(figure);
    figure.addEventListener("pointermove", move);
    figure.addEventListener("pointerleave", leave);
    return () => {
      loop.stop();
      resize.disconnect();
      figure.removeEventListener("pointermove", move);
      figure.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <figure ref={figureRef} className={`portrait ${className}`}>
      <img src={SRC} alt="Giovanni De Stasio in a dark suit, black tie and rimless glasses" width={1209} height={1400} />
      <canvas ref={canvasRef} aria-hidden="true" />
    </figure>
  );
}
