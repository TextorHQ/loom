# Rules

The hard rules for every Textor surface: sites, docs, web apps, iOS and Android. Each one is short enough to quote in a review. Where a test checks a rule, it says so.

A product may add stricter rules of its own. It may never loosen these. See [products](products.md).

## Colour

1. Use colour roles from `dist/tokens.css`, never a hex in a stylesheet. *Checked: catalog examples may not set inline styles.*
2. Text meets 4.5:1 on its ground, body text 7:1, and an edge a person must see 3:1, in both themes. *Checked: `contrast.pairs` in the tokens.*
3. Every colour has a light and a dark value. Pages follow the system setting and may let a person override it with `data-theme`.
4. The brand has no accent hue. Links, focus and the selected place are ink.
5. `ok` and `bad` colour a word. They never stand alone.
6. A hue a product adds means one thing, and appears nowhere else.

## Type

7. Fraunces 600 for headings and names. Hanken Grotesk 400 and 600 for everything a product says. The reader's own serif for text a person or agent wrote. Monospace for code.
8. Nothing a reader needs is below 15 px. Body text is 17 px on a 1.6 line.
9. Sizes come from the `--text-*` steps. On phones, use the platform's text styles so the person's text size setting scales them.
10. Sentence case everywhere. The upper-case kicker is for site section heads only.

## Space and shape

11. Space comes from the scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
12. Text runs no wider than 680 px.
13. Corners are soft: `--corner` (10 px) on controls, `--surface` (16 px) on cards, panels, notes and code. Phones keep the platform's corners.
14. Hairlines are 1 px, strong rules and control edges 1.5 px, focus rings 2 px.
15. No shadows, gradients, background pictures or blur. The one exception is the light an [agent](../components/agent.md) gives off.

## Parts

16. One main button per screen.
17. Every field has a visible label.
18. Use a component from the catalog before making a new one. A new part needs a page in `components/` with every section filled. *Checked: every page has the same sections, a stylesheet and an example.*
19. A product-only part, such as Mordant's thread or weave, lives in the product, not in Loom.

## Motion

20. Presses and hovers take 120 to 200 ms on Loom's ease. All other motion is the platform's.
21. With reduced motion, nothing moves. *Checked by `css/base.css`.*

## Words

22. Follow [words](words.md). Name an action by what it does. No exclamation marks. No emoji.

## Access

23. Every target is 44 px on the web and iOS, 48 dp on Android.
24. Every page works by keyboard, with a visible 2 px focus ring.
25. Every web page has a [skip link](../components/skip-link.md), one `h1`, and headings in order.
