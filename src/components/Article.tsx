import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { Link } from "react-router-dom";
import type { LinkItem, Section } from "../types";

/** The first link is a button, the others are plain. Files and other sites open in a new tab. */
export function Links({ links }: { links: LinkItem[] }) {
  if (!links.length) return null;
  return (
    <p className="links">
      {links.map(({ href, label }, i) =>
        href.startsWith("/") && !href.endsWith(".pdf") ? (
          <Link key={href} className={i ? "" : "button"} to={href}>
            {label}
          </Link>
        ) : (
          <a key={href} className={i ? "" : "button"} href={href} target="_blank" rel="noreferrer">
            {label} <ArrowTopRightIcon aria-hidden="true" />
          </a>
        ),
      )}
    </p>
  );
}

export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="sections">
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <div>
            {[section.body].flat().map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
