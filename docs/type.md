# Type

Four faces, each with one job.

<!-- tokens:font -->
| Face | Token | Weights | Use |
| --- | --- | --- | --- |
| Fraunces | `--font-display` | 600 | Headlines and the name in a logo. |
| Hanken Grotesk | `--font-sans` | 400, 600 | Everything a product itself says. |
| ui-serif | `--font-serif` | 400 | Text a person or agent wrote, such as a memory. The reader's own serif. |
| ui-monospace | `--font-mono` | 400 | Ids, keys, code. |
<!-- /tokens:font -->

Fraunces and Hanken Grotesk ship in `fonts/` as WOFF2, under the SIL Open Font License 1.1. `css/fonts.css` loads them. The serif and the mono are the reader's own, so a memory never looks like something the product said.

## Sizes

<!-- tokens:text -->
| Token | Size |
| --- | --- |
| `--text-label` | 0.9375rem (15 px) |
| `--text-sm` | 0.9375rem (15 px) |
| `--text-md` | 1.0625rem (17 px) |
| `--text-lg` | 1.25rem (20 px) |
| `--text-lead` | `clamp(1.1875rem, 0.4vw + 1.05rem, 1.4375rem)` |
| `--text-title` | `clamp(1.375rem, 0.6vw + 1.15rem, 1.75rem)` |
| `--text-page` | `clamp(2.5rem, 3.5vw + 1.25rem, 4.5rem)` |
| `--text-section` | `clamp(2.25rem, 2.4vw + 1.4rem, 3.75rem)` |
| `--text-display` | `clamp(3rem, 5.6vw + 1rem, 7rem)` |
<!-- /tokens:text -->

- Body text is `--text-md`, 17 px, on a 1.6 line.
- Nothing a reader needs is set below 15 px.
- Headings use `clamp()`, so they grow with the window between a floor and a ceiling.

## On phones

Never set a size in points. Pick a text style and let the person's text size setting scale it.

| Role | iOS | Android |
| --- | --- | --- |
| Screen title | `largeTitle`, serif | `headlineMedium`, serif |
| A part's title | `title2`, serif | `titleLarge`, serif |
| Body | `body` | `bodyLarge` |
| Meta line, label | `footnote` | `labelMedium` |
| Small print | `caption` | `bodySmall` |

The sans on phones is the platform's own: San Francisco and Roboto (or the maker's face). Content text written by a person stays in the system serif.

## Rules

- Fraunces is only ever 600. Do not fake bold or italic: `font-synthesis: none`.
- Weight 600 is the only emphasis in sans. No italics for emphasis, no underline except links.
- Numbers in tables and stats use tabular figures.
