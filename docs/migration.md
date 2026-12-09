# Moving the website and Mordant onto Loom

Before Loom, the same values lived in three places: `TextorHQ/brand` tokens, the website's `src/styles/tokens.css`, and Mordant's `design/tokens.json`. They had begun to drift. This page lists where Loom settled each difference, then the steps for each product.

## Where Loom settled a difference

| Topic | Website | Mordant | Loom |
| --- | --- | --- | --- |
| Colour names | `--color-paper`, `--color-ink-2`, `--color-rule` | `--paper`, `--muted`, `--line` | Mordant's short names. `ink-2` is `muted`, `rule` is `line`, `rule-strong` is `line-strong`, `paper-2` is `raised` |
| Panel colours | `--color-panel*` | none | `panel`, `on-panel`, `on-panel-muted`, `panel-line` |
| Selected ground | none | `accent-low` | `selected` |
| Text on selected | none | `accent-high` (same as `ink`) | dropped: use `ink` |
| Control corner | 2 px | 2 px in tokens, 6 px in one line of the guide | 2 px |
| Space steps | 4 to 128, with 48 | 4 to 40, with 40 | 4 to 128. 40 is gone; use 32 or 48 |
| Hover time | 200 ms | 120 ms presses, 200 ms ease | 120 ms micro, 200 ms short, one ease |
| Panel buttons | `.button-panel`, `.button-panel-quiet` | none | none: `.panel` reassigns roles, so `.button` works on it |
| Status pill | `.status` | banned on product screens | `.tag` for sites; products may stay stricter |

## The website

1. Add `@textorhq/loom` at an exact version.
2. Replace `src/styles/tokens.css` and `base.css` with an import of `@textorhq/loom`.
3. Rename colour variables with the table above.
4. Move shared pieces to Loom classes: `.nav` to `.nav-bar`, `.sec` to `.rail-section`, `.posts` to `.entries`, `.status` to `.tag`, `.project` to `.panel`, `.questions li` to `.card`, `.foot` to `.footer`.
5. Use `svg()` from `@textorhq/loom/stitch` in `Stitch.astro`.
6. Keep `scripts/contrast.mjs` only for site-only pairs, or remove it.

## Mordant

1. Add `@textorhq/loom` at an exact version for the web app and the docs site.
2. Cut `design/tokens.json` down to Mordant's own values: the five dyes, the depths, and Mordant's sizes such as the stitch and the weave cell. Keep `ok` and `bad` out: they come from Loom.
3. In `app.css` and `site/src/styles/tokens.css`, import Loom's tokens and keep only the dyes.
4. Copy `dist/ios/Loom.xcassets` and `dist/android/res` beside Mordant's dye files. Rename uses: `Paper` to `LoomPaper`, `mordant_paper` to `loom_paper`, and so on.
5. In `docs/design.md`, point the colour, type, space and words sections at Loom and keep only what is Mordant's.
6. Change `test/design.test.ts` to check the dyes against Loom's grounds.
