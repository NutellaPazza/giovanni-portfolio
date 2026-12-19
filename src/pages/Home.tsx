import { ArrowRightIcon } from "@radix-ui/react-icons";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Portrait } from "../components/Portrait";
import { profile } from "../data/profile";
import { Engraver } from "../lib/engrave";
import { clamp, createLoop, easeOut, hasPointer, lerp, loadImage, prefersStill, range, smooth } from "../lib/motion";

const index = [
  { href: "/projects", title: "Work", text: "A Bitcoin system I traded live, an option pricing app, a VIX backtest" },
  { href: "/research", title: "Research", text: "The bond sell-off, the Hormuz shock, gold and US debt" },
  { href: "/ventures", title: "Ventures", text: "Vantedge, Vault Capital, and 24 hours at a hackathon" },
  { href: "/experiences", title: "Experience", text: "The IMC Prosperity 4 final, Finanz, EY, Bocconi" },
  { href: "/about", title: "About", text: "Physics before finance. Mountains, cinema, chess, Smash Bros" },
];

/** The photo, and where the rider sits on it. */
const PHOTO = { src: "/photos/rider.webp", ratio: 1650 / 2200, rider: [0.622, 0.735] as [number, number] };

/*
 * The stage, as windows of scroll progress:
 * 0.00–0.40  the view comes down from the sky to the rider (wide screens only)
 * 0.06–0.24  the name steps aside
 * 0.34–0.82  the view dives into the engraving until its lines are as far apart as the index rows
 * 0.52–0.80  the picture drains out of the lines
 * 0.78–0.92  the index appears on them
 */
export function Home() {
  const stageRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const indexRef = useRef<HTMLDivElement | null>(null);
  const rowsRef = useRef<HTMLUListElement | null>(null);
  const [still] = useState(prefersStill);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const intro = introRef.current;
    const list = indexRef.current;
    const rows = rowsRef.current;
    if (!stage || !canvas || !intro || !list || !rows) return;

    let engraver: Engraver | null = null;
    let gone = false;
    let w = 0;
    let h = 0;
    let clear: [number, number, number, number] = [0, 0, 1, 1];
    let firstRow = 0;
    let rowHeight = 100;
    let p = 0;
    let began = 0;
    let draw = still ? 1 : 0;
    let lens = { x: 0, y: 0, r: 0 };
    let target = { x: 0, y: 0, r: 0 };

    const measure = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const origin = canvas.getBoundingClientRect();
      const text = intro.getBoundingClientRect();
      const left = text.left - origin.left;
      const top = text.top - origin.top;
      clear = [left + text.width * 0.4, top + text.height * 0.5, text.width * 0.86, text.height * 0.82];
      firstRow = rows.getBoundingClientRect().top - origin.top;
      rowHeight = rows.children[0]?.getBoundingClientRect().height ?? 100;
      engraver?.resize(w, h);
    };

    const progress = () => {
      const box = stage.getBoundingClientRect();
      return still ? 0 : clamp(-box.top / Math.max(1, box.height - window.innerHeight));
    };

    const loop = createLoop((now) => {
      if (!engraver) return false;
      if (draw < 1 && document.documentElement.dataset.intro !== "on") {
        if (!began) began = now;
        draw = range(now - began, 0, 2200);
      }
      const goal = progress();
      p = still || Math.abs(goal - p) < 0.0004 ? goal : p + (goal - p) * 0.14;

      const wide = w / h > 0.95;
      const base = Math.max(h, w / PHOTO.ratio);
      const period = clamp(w / 270, 3.9, 6);
      const pan = wide ? smooth(range(p, 0, 0.4)) : 1;
      const dive = smooth(range(p, 0.34, 0.82));
      const zoom = (rowHeight / period) ** dive;
      const drain = smooth(range(p, 0.52, 0.8));
      const aside = smooth(range(p, 0.06, 0.24));

      // On a wide screen the photo is far taller than the view: start on the sky and the rocks.
      const restY = h * 0.56;
      const startY = wide ? PHOTO.rider[1] * base - base * 0.145 : h - (1 - PHOTO.rider[1]) * base;
      const focusY = lerp(startY, wide ? restY : startY, pan);
      // Keep the rider near the middle, but never uncover a side of the photo.
      const across = base * PHOTO.ratio;
      const focusX = clamp(w * 0.56, w - (1 - PHOTO.rider[0]) * across, PHOTO.rider[0] * across);
      const anchor = lerp(focusY, firstRow, dive);

      lens.x += (target.x - lens.x) * 0.25;
      lens.y += (target.y - lens.y) * 0.25;
      const open = range(p, 0.5, 0.42) * target.r;
      lens.r += (open - lens.r) * 0.2;

      engraver.render({
        focus: [focusX, focusY],
        target: PHOTO.rider,
        photoHeight: base * zoom,
        period: period * zoom,
        anchor,
        ink: 1 - drain,
        hatch: 1 - range(p, 0.38, 0.5),
        rule: lerp(0.45, 1.5, smooth(range(p, 0.5, 0.8))),
        relief: 2.6 * (1 - drain),
        draw: easeOut(draw),
        clear: [clear[0], clear[1], clear[2] * (1 + aside * 0.2), Math.max(1, clear[3] * (1 - aside))],
        lens: [lens.x, lens.y, lens.r > 1 ? lens.r : 0],
        develop: 0,
      });

      if (!still) {
        intro.style.opacity = String(1 - range(p, 0.06, 0.2));
        intro.style.transform = `translate3d(0, ${-aside * 60}px, 0)`;
        intro.style.visibility = p > 0.21 ? "hidden" : "visible";
        const shown = range(p, 0.78, 0.92);
        list.style.opacity = String(shown);
        list.style.visibility = shown > 0.02 ? "visible" : "hidden";
      }
      const settling = Math.abs(target.x - lens.x) + Math.abs(target.y - lens.y) + Math.abs(open - lens.r) > 0.5;
      return draw < 1 || p !== goal || settling;
    });

    const wake = () => loop.wake();
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const overText = (event.target as HTMLElement).closest(".hero-text, .index");
      target = { x: event.clientX - box.left, y: event.clientY - box.top, r: overText ? 0 : 118 };
      if (lens.r < 1) lens = { ...target, r: lens.r };
      loop.wake();
    };
    const leave = () => {
      target = { ...target, r: 0 };
      loop.wake();
    };
    const inked = (event: TransitionEvent) => {
      if (event.propertyName !== "--ink") return;
      engraver?.readColors();
      loop.wake();
    };
    document.documentElement.addEventListener("transitionend", inked);
    const pin = canvas.parentElement!;
    const resize = new ResizeObserver(() => {
      measure();
      loop.wake();
    });
    // The GDS intro holds the first lines back until it leaves.
    const held = new MutationObserver(wake);

    loadImage(PHOTO.src).then((image) => {
      if (gone) return;
      engraver = Engraver.create(canvas, image);
      if (!engraver) return setPlain(true);
      resize.observe(canvas);
      resize.observe(intro);
      held.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
      window.addEventListener("scroll", wake, { passive: true });
      if (hasPointer()) {
        pin.addEventListener("pointermove", move);
        pin.addEventListener("pointerleave", leave);
      }
      document.fonts.ready.then(() => {
        measure();
        loop.wake();
      });
    }).catch(() => setPlain(true));

    return () => {
      gone = true;
      loop.stop();
      resize.disconnect();
      held.disconnect();
      document.documentElement.removeEventListener("transitionend", inked);
      window.removeEventListener("scroll", wake);
      pin.removeEventListener("pointermove", move);
      pin.removeEventListener("pointerleave", leave);
      engraver?.destroy();
    };
  }, [still]);

  return (
    <section ref={stageRef} className={still || plain ? "stage stage--still" : "stage"} aria-label="Giovanni De Stasio">
      <div className="stage-pin">
        {plain ? (
          <img className="stage-photo" src={PHOTO.src} alt="" />
        ) : (
          <canvas ref={canvasRef} className="stage-canvas" role="img" aria-label="Giovanni riding a horse in the desert, with rock towers behind him, drawn in engraved lines" />
        )}
        <div ref={introRef} className="hero-text">
          <h1>
            Giovanni <br />
            De Stasio
          </h1>
          <p>
            I study finance at Bocconi and build trading systems and apps. When I'm not at a screen, I'm usually somewhere
            like this.
          </p>
          <div className="hero-links">
            <Link className="button" to="/projects">
              See my work <ArrowRightIcon aria-hidden="true" />
            </Link>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.email}>Email</a>
          </div>
        </div>
        <div ref={indexRef} className="index">
          <ul ref={rowsRef}>
            {index.map((item) => (
              <li key={item.href}>
                <Link to={item.href}>
                  <span className="index-title">{item.title}</span>
                  <span className="index-text">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Portrait className="index-portrait" />
        </div>
      </div>
    </section>
  );
}
