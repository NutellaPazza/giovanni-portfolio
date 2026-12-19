import { useEffect, useRef, useState } from "react";
import { Engraver, type EngraveState } from "../lib/engrave";
import { createLoop, easeOut, hasPointer, loadImage, prefersStill, range } from "../lib/motion";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Point of the photo to keep in view, 0 to 1. */
  centre?: [number, number];
  className?: string;
};

/**
 * A photo printed as an engraving. The lines are cut when it scrolls into view; hovering
 * opens a lens on the real photo, and a click or tap develops the whole picture.
 */
export function Engraving({ src, alt, width, height, centre = [0.5, 0.5], className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [plain, setPlain] = useState(false);
  const [developed, setDeveloped] = useState(false);
  const want = useRef(0);
  const wake = useRef(() => {});

  useEffect(() => {
    want.current = developed ? 1 : 0;
    wake.current();
  }, [developed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let engraver: Engraver | null = null;
    let gone = false;
    const still = prefersStill();
    let w = 0;
    let h = 0;
    let begun = 0;
    let draw = still ? 1 : 0;
    let develop = 0;
    let lens = { x: 0, y: 0, r: 0 };
    let target = { x: 0, y: 0, r: 0 };

    const loop = createLoop((now) => {
      if (!engraver) return false;
      if (draw < 1) {
        if (!begun) begun = now;
        draw = range(now - begun, 0, 1900);
      }
      develop += (want.current - develop) * (still ? 1 : 0.09);
      lens.x += (target.x - lens.x) * 0.25;
      lens.y += (target.y - lens.y) * 0.25;
      lens.r += (target.r - lens.r) * 0.2;
      const photoHeight = Math.max(h, (w * height) / width);
      const photoWidth = (photoHeight * width) / height;
      const keep = (c: number, view: number, photo: number) => Math.min(photo - view / 2, Math.max(view / 2, c * photo)) / photo;
      const state: EngraveState = {
        focus: [w / 2, h / 2],
        target: [keep(centre[0], w, photoWidth), keep(centre[1], h, photoHeight)],
        photoHeight,
        period: Math.max(3.8, Math.min(5.4, w / 165)),
        anchor: 0,
        ink: 1,
        hatch: 1,
        rule: 0.5,
        relief: 2.4,
        draw: easeOut(draw),
        clear: [0, 0, 0, 0],
        lens: [lens.x, lens.y, lens.r > 1 ? lens.r : 0],
        develop,
      };
      engraver.render(state);
      return draw < 1 || Math.abs(want.current - develop) > 0.002 || Math.abs(target.r - lens.r) > 0.4 ||
        Math.abs(target.x - lens.x) + Math.abs(target.y - lens.y) > 0.4;
    });
    wake.current = loop.wake;

    const resize = new ResizeObserver(() => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      engraver?.resize(w, h);
      if (engraver && (draw > 0 || begun)) loop.wake();
    });
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        seen.disconnect();
        loop.wake();
      }
    }, { threshold: 0.2 });

    loadImage(src).then((image) => {
      if (gone) return;
      engraver = Engraver.create(canvas, image);
      if (!engraver) return setPlain(true);
      resize.observe(canvas);
      seen.observe(canvas);
    }).catch(() => setPlain(true));

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      target = { x: event.clientX - box.left, y: event.clientY - box.top, r: 120 };
      if (lens.r < 1) lens = { ...target, r: lens.r };
      loop.wake();
    };
    const leave = () => {
      target = { ...target, r: 0 };
      loop.wake();
    };
    // A page change fades the ink from one note to the next; take the final colour.
    const inked = (event: TransitionEvent) => {
      if (event.propertyName !== "--ink") return;
      engraver?.readColors();
      loop.wake();
    };
    document.documentElement.addEventListener("transitionend", inked);
    if (hasPointer()) {
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", leave);
    }
    return () => {
      gone = true;
      loop.stop();
      resize.disconnect();
      seen.disconnect();
      document.documentElement.removeEventListener("transitionend", inked);
      engraver?.destroy();
    };
    // The photo and its framing never change for a mounted engraving.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (plain) return <img className={`engraving ${className}`} src={src} alt={alt} width={width} height={height} loading="lazy" />;
  return (
    <button type="button" className={`engraving ${className}`} aria-pressed={developed} onClick={() => setDeveloped((v) => !v)}>
      <canvas ref={canvasRef} role="img" aria-label={alt} />
      <span className="engraving-hint">{developed ? "Back to the engraving" : "See the photo"}</span>
    </button>
  );
}
