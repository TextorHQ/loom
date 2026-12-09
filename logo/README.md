# The Loom logo

Loom is a Textor project. It wears the Textor brand and has one mark of its own, the warp, drawn in the style of the Textor needle and the Mordant drop.

## The mark

Three warp threads on a loom, with a strip of cloth woven across them: over the first thread, under the second, over the third. Loom is the frame every Textor thread is woven on.

Put the three marks side by side and they read as one family: the same cloth on the same line, and a different thing passing through it. The needle carries a thread. The drop fixes the dye. The warp holds the cloth.

- Grid: 64 by 64, the needle's grid. The parts are in `mark.json`; `scripts/logo.mjs` draws them.
- The cloth sits on the needle's own line, 36 to 46. Its outer pieces are 14 wide, as in the other two marks.
- The three threads are 6 wide and take the room the needle and the drop take, 18 to 46. There is a gap of 4 between every part.
- Free thread ends are fully round, like the needle's head. Cut ends are softened by 1.2, like every corner in the family.
- The middle thread passes under the cloth, so it is cut, with a gap of 4 above and below the cloth.
- Under 32 pixels use the compact mark: thicker threads and only the middle piece of cloth. It is the one in the favicon.
- The mark is Ink on Paper, and Paper on Ink. It takes no other colour.
- Keep the width of one outer piece of cloth clear on each side.

## The name

"Loom" in Fraunces SemiBold, outlined from the same font file as the Textor and Mordant names. The outline is in `wordmark.json`, so the logo loads no font.

The lockup has the geometry of the Textor and Mordant lockups: the mark at 2.95 times its grid on the left, the name at a cap height of 140 starting 239.17 from the left, the baseline at 165.98.

## Files

`npm run build` writes these. `npm test` fails when one is stale.

| File | Use |
| --- | --- |
| `mark.svg`, `mark-dark.svg`, `mark-ink.svg` | The warp on light, on dark, and in `currentColor` |
| `mark-compact.svg` | The heavier warp, for 32 px and under |
| `lockup.svg`, `lockup-dark.svg`, `lockup-ink.svg` | The warp with the name |
| `favicon.svg` | Paper compact mark on an Ink square |
| `app-icon.svg` | 1024 square, Paper mark on Ink |
| `../site/public/brand/loom-*.svg` | Copies the docs site serves |

## Do not

Redraw, stretch, tilt, recolour, outline or add an effect. Do not set the name in live text in place of the outline.
