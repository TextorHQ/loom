---
title: Section with rail
summary: A front-page section with a margin rail. Its number and label share a line, and a stitch runs down beside the body.
group: Layout
status: stable
used-by: website, mordant
---
# Section with rail

A front-page section with a margin rail. Its number and label share a line, and a stitch runs down beside the body.

## Use it for

- The sections of a website front page: the Textor site, the Mordant site.

## Don't use it for

- Products, docs pages or posts. They use plain sections.

## Anatomy

1. Rail: 88 px wide (64 px on tablets, 36 px on phones) on the leading edge.
2. Number: two digits, 15 px, weight 600, `muted`.
3. Label: a [kicker](label.md) on the same baseline as the number.
4. Stitch: one word of the page's sentence, running down the rail. See [stitch](stitch.md).
5. Body: the section's heading and content.
6. A hairline over the body column, not over the rail.

## Rules

1. Read top to bottom, the stitch words on one page spell one true sentence, and the last section ends at the needle.
2. The page says the sentence in words somewhere, often the footer.
3. Number sections from 01 in order. Do not skip.

## Web

```html
<section class="rail-section" aria-labelledby="work-head">
  <span class="rail-n" aria-hidden="true">01</span>
  <p class="kicker">How we work</p>
  <div class="rail" aria-hidden="true"><svg class="stitch" viewBox="0 0 8 141" width="8" height="141" fill="currentColor" aria-hidden="true"><rect x="0" y="0" width="8" height="20" rx="4"/><rect x="0" y="25" width="8" height="20" rx="4"/><rect x="0" y="50" width="8" height="20" rx="4"/><rect x="0" y="85" width="8" height="20" rx="4"/><rect x="0" y="110" width="8" height="8" rx="4"/><rect x="0" y="133" width="8" height="8" rx="4"/></svg></div>
  <div class="rail-body">
    <h2 class="section-title" id="work-head">One thread at a time</h2>
  </div>
</section>
```

Make the stitch with `svg(word, { vertical: true })` from `@textorhq/loom/stitch`.

## iOS

Not used.

## Android

Not used.

## Accessibility

- The number and the stitch are hidden from screen readers. The heading carries the section's name.
