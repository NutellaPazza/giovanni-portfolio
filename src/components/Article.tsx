import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import type { LinkItem, Section } from "../types";

export function Links({ links }: { links: LinkItem[] }) {
  if (!links.length) return null;
  return (
    <p className="piece-links">
      {links.map((link, i) => (
        <a key={link.href} className={i ? "" : "button"} href={link.href} target="_blank" rel="noreferrer">
          {link.label} <ArrowTopRightIcon aria-hidden="true" />
        </a>
      ))}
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
