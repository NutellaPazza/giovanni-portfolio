# Design

## Idea

Banknotes show landscapes and portraits engraved in lines of ink. Giovanni studies money, and has a photo on horseback among rock towers. So the photos on this site are engraved, live, in lines of ink.

## Colour

One ink on one paper for the whole site: the green of a banknote. `--ink` and `--paper` in `src/styles.css` are the only two colours; secondary text and hairlines are mixes of them, and secondary text stays above 4.5:1.

Pictures that arrive with their own colours are printed in the ink (`.inked`). The VIX charts are the exception: they keep their original colours.

## Structure

Seven pages, and each thing lives in one place.

| Page | What goes there |
|---|---|
| Work | Real jobs only |
| Projects | Things built alone: systems, apps, backtests |
| Research | Papers |
| Ventures | Startups and hackathons, in separate groups |
| Competitions | Trading and maths contests |
| Education | Degree, campus roles, certificates |
| About | The person |

Work, Ventures, Competitions and Education share one page component (`Entries.tsx`) and differ only in `src/data/`.

## Type

Mona Sans, self-hosted, one family for everything. Headings are wide and heavy (`font-stretch: 116%`, weight 760); text is regular width. The intro terminal uses the system monospace.

## Signature pieces

- **Engraving** (`lib/engrave.ts`): a WebGL2 shader draws a photo as horizontal lines that swell where the photo is dark, with a second set of lines crossing the shadows. On the About page a click develops the real photo. Nothing on the home photo reacts to the cursor: it gets in the way of scrolling.
- **Home scroll**: the view comes down from the sky to the rider, then goes into the engraving until its lines become the ruled rows of the index.
- **Microprint** (`Portrait.tsx`): under the cursor the portrait is redrawn in tiny words, like the text hidden on a note.
- **GDS intro**: a terminal types the ticker, Enter opens the site, and the screen dissolves into characters. Home only, once per session.
- **Dollar trail**: follows a fine pointer, in the same ink.

## Motion rules

- Under `prefers-reduced-motion`, or without WebGL2, the home page is a still picture followed by the index. No intro, no trail.
- Loops stop when their canvas is off screen.
- Hovering a row dims the others. No image floats over the list.
- No decoration that says nothing about the content: no ornaments, no unexplained big numbers.

## Copy

First person, plain words, only facts that can be checked. Never publish the VIX strategy's code or parameters.
