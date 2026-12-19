export type LinkItem = { label: string; href: string };

/** The engraved rosette of an item: its folds count something real about the work. */
export type Rosette = { folds: number; cut: "woven" | "petals" | "lace" | "shell"; meaning: string };

export type Section = { title: string; body: string | string[] };

export type Figure = { src: string; alt: string; caption: string; width: number; height: number };

export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  line: string;
  rosette: Rosette;
  sections: Section[];
  tools: string[];
  links: LinkItem[];
  figures?: Figure[];
};

export type Paper = {
  slug: string;
  title: string;
  publisher: string;
  published: string;
  authors: string[];
  line: string;
  /** The one thing to remember from the paper, set large. */
  figure: { value: string; meaning: string };
  rosette: Rosette;
  body: string[];
  links: LinkItem[];
};

export type Role = {
  id: string;
  organisation: string;
  role: string;
  place: string;
  /** "Oct 2025" */
  start: string;
  /** "Mar 2026", or null while it is still going. */
  end: string | null;
  line: string;
  did: string[];
  image?: { src: string; alt: string; width: number; height: number };
  links?: LinkItem[];
};

export type Venture = {
  name: string;
  role: string;
  when: string;
  line: string;
  body: string;
  rosette: Rosette;
  link?: LinkItem;
};
