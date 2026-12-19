# Design

## Idea

Banknotes show landscapes and portraits engraved in lines of ink. Giovanni studies money, and has a photo on horseback among rock towers. So the photos on this site are engraved, live, in lines of ink.

## Colour

Each section is printed with one ink on one paper, taken from a euro note. The pairs are the `[data-note]` rules in `src/styles.css`.

| Section | Note | Ink |
|---|---|---|
| Home | €100 | green |
| Work | €20 | blue |
| Research | €10 | red |
| Ventures | €200 | yellow and brown |
| Experience | €5 | grey |
| About | €500 | plum |

Nothing else adds a colour. Secondary text and hairlines are mixes of the same ink and paper, and secondary text stays above 4.5:1. The VIX charts keep their original colours.

`index.html` sets the note before the first paint, so a page never flashes in the wrong ink.

## Type

Mona Sans, self-hosted, one family for everything. Headings are wide and heavy (`font-stretch: 116%`, weight 760); text is regular width. The intro terminal uses the system monospace.

## Signature pieces

- **Engraving** (`lib/engrave.ts`): a WebGL2 shader draws a photo as horizontal lines that swell where the photo is dark, with a second set of lines crossing the shadows. Hovering opens a lens on the real photo; on the About page a click develops all of it.
- **Home scroll**: the view comes down from the sky to the rider, then goes into the engraving until its lines become the ruled rows of the index.
- **Rosettes** (`Rosette.tsx`): the guilloche patterns printed on notes. The number of folds counts something real in each project, paper or venture. Keep it that way for new entries.
- **Microprint** (`Portrait.tsx`): under the cursor the portrait is redrawn in tiny words, like the text hidden on a note.
- **GDS intro**: a terminal types the ticker, Enter opens the site, and the screen dissolves into characters. Home only, once per session.
- **Dollar trail**: follows a fine pointer, in the ink of the page.

## Motion rules

- Under `prefers-reduced-motion`, or without WebGL2, the home page is a still picture followed by the index. No intro, no trail.
- Loops stop when their canvas is off screen.
- Hovering a row dims the others. No image floats over the list.

## Copy

First person, plain words, only facts that can be checked. Never publish the VIX strategy's code or parameters.
