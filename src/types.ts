export type LinkItem = { label: string; href: string };

export type Section = { title: string; body: string | string[] };

/** `inked` prints the picture in the site's ink. The backtest charts keep their own colours. */
export type Figure = { src: string; alt: string; caption: string; width: number; height: number; inked?: boolean };

export type Project = {
  slug: string;
  title: string;
  year: string;
  kind: string;
  line: string;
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
  body: string[];
  links: LinkItem[];
};

/** One job, venture, competition or course. */
export type Entry = {
  id: string;
  name: string;
  role: string;
  when: string;
  line: string;
  body?: string[];
  links?: LinkItem[];
  figure?: Omit<Figure, "caption">;
};

/** A page made of entries. Groups get a heading only when the page has more than one. */
export type Shelf = { title: string; intro: string; groups: { title: string; entries: Entry[] }[] };
