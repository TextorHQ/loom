---
title: Stitch
summary: The running stitch. A line of short and long stitches that spells a true sentence in Morse code.
group: Brand
status: stable
used-by: website, mordant
---
# Stitch

The running stitch. A line of short and long stitches that spells a true sentence in Morse code.

## Use it for

- Underlining one thing, or joining two, once per surface.
- The margin rail on a front page, one word per section. See [section with rail](section-rail.md).

## Don't use it for

- Decoration with no message, a border, or a divider.
- Products' working screens. Mordant's own stitch, a 3 px length of dyed thread beside a memory, is a different part and belongs to Mordant.

## Anatomy

1. Rounded stitches, 1.6 units thick. A dot is 1.6 units long, a dash 4.
2. Gaps: 1 unit inside a letter, 3 between letters, 7 between words.
3. Colour: the text colour of its ground.

## Rules

1. It always spells something true from that surface or from the values. Say what it spells nearby or in its label.
2. One stitch line per surface.
3. Straight lines only, on flat grounds.
4. Draw it with `svg()` from `@textorhq/loom/stitch`. Do not hand-place stitches. The tests read every stitch back to check it.

## Web

```html
<svg class="stitch" viewBox="0 0 446.4000000000001 9.600000000000001" width="446.4000000000001" height="9.600000000000001" fill="currentColor" role="img" aria-label="A stitched line that spells “memory” in Morse code"><rect x="0" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="30" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="72" y="0" width="9.600000000000001" height="9.600000000000001" rx="4.800000000000001"/><rect x="99.6" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="129.6" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="171.6" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="201.6" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="231.6" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="273.6" y="0" width="9.600000000000001" height="9.600000000000001" rx="4.800000000000001"/><rect x="289.20000000000005" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="319.20000000000005" y="0" width="9.600000000000001" height="9.600000000000001" rx="4.800000000000001"/><rect x="346.80000000000007" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="376.80000000000007" y="0" width="9.600000000000001" height="9.600000000000001" rx="4.800000000000001"/><rect x="392.4000000000001" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/><rect x="422.4000000000001" y="0" width="24" height="9.600000000000001" rx="4.800000000000001"/></svg>
<p class="stitch-caption">The stitch spells “memory”.</p>
```

```js
import { svg } from "@textorhq/loom/stitch";
svg("memory", { label: "A stitched line that spells “memory” in Morse code" });
```

## iOS

Draw it with `Canvas` from the same marks: port `marks()` and keep its numbers.

## Android

Draw it with `Canvas` in Compose from the same marks.

## Accessibility

- When the page says the sentence in words, the stitch is hidden from screen readers. Otherwise it has `role="img"` and a label that says what it spells.
