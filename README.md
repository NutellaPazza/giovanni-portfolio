# Giovanni De Stasio: portfolio

My personal site: the trading systems and apps I build, the research I write, and what I do when I'm not at a screen.

**Live:** https://giovanni-portfolio-rho.vercel.app/

![The home page: a photo of me on horseback among rock towers, engraved in green lines](public/share.jpg)

## The idea

Banknotes show landscapes and portraits engraved in lines of ink. I study money, so I had my own photos engraved the same way. A small WebGL shader redraws each one in your browser, and the whole site uses a single green ink. On the About page you can switch from the engraving to the real photo.

## Stack

React 19, TypeScript, Vite and React Router, with plain CSS. Deployed on Vercel.

```
src/
├── data/          # work, projects, papers, ventures, competitions and education as typed objects
├── pages/         # page layouts
├── components/    # engraved photo, portrait lens, intro, navigation
└── lib/           # the engraving shader and small motion helpers
public/            # photos, charts, research PDFs, CV
```

To add a project or a paper, add an entry in `src/data/`. `DESIGN.md` explains the look, `PRODUCT.md` who the site is for.

## Run it

```bash
npm install
npm run dev
```
