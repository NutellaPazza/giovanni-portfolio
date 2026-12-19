import { useRef, useState } from "react";
import type { Figure } from "../types";

/** Charts at reading size; a click opens one full screen in a native dialog. */
export function Gallery({ figures }: { figures: Figure[] }) {
  const dialog = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState<Figure | null>(null);

  return (
    <>
      <div className="gallery">
        {figures.map((figure) => (
          <figure key={figure.src}>
            <button
              type="button"
              className={figure.inked ? "inked" : undefined}
              aria-label={`Enlarge: ${figure.alt}`}
              onClick={() => {
                setOpen(figure);
                dialog.current?.showModal();
              }}
            >
              <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" />
            </button>
            <figcaption>{figure.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label={open?.alt} onClick={() => dialog.current?.close()}>
        {open && <img src={open.src} alt={open.alt} width={open.width} height={open.height} />}
        <button type="button" className="button">
          Close
        </button>
      </dialog>
    </>
  );
}
