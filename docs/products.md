# Products

Loom is shared. A product, such as Mordant or the Textor website, builds on it.

## The rule

**A product may be stricter than Loom, never looser.**

- Stricter: Mordant bans cards and tags on its working screens. That is fine.
- Looser: a product that adds a shadow, a hex in a stylesheet, or a 13 px label breaks Loom. Change Loom first, or don't do it.

## What a product may add

1. **Hues with one meaning.** Mordant adds five dyes, one for each family of memory. A product hue:
   - lives in the product's own tokens file, beside Loom's, in the same light and dark form;
   - means one thing and appears nowhere else, not for charts, tags or buttons;
   - meets 3:1 as a mark on `paper` and `raised`, or 4.5:1 if it is ever text;
   - never touches the logo.
2. **Parts of its own.** Mordant's thread, weave, strata and river belong to Mordant. They are built from Loom's roles and steps and documented in the product, in the same sections as a Loom component.
3. **One named motion.** Such as Mordant's stitch taking its dye when a memory is kept.

## When a part belongs in Loom

Move a part into Loom when a second product needs it. Until then it stays where it is used. Open an issue in Loom with both uses, then a pull request with its page in `components/`.

## Keeping in step

- Web: depend on `@textorhq/loom` at an exact version and import its CSS. Do not copy values.
- iOS and Android: copy `dist/ios` and `dist/android` at a tagged version, and note the version in the product.
- A product's tests should fail when its copy differs from the Loom version it names.
