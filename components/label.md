---
title: Label
summary: "Names what follows: a group of rows, a list, a value. Sentence case in products, upper case only as a site's section kicker."
group: Text
status: stable
used-by: website, mordant
---
# Label

Names what follows: a group of rows, a list, a value. Sentence case in products, upper case only as a site's section kicker.

## Use it for

- `.label`: section labels in a product, such as "Lately" or "Tied to", and names over values.
- `.kicker`: the small upper-case label over a section on a website front page.

## Don't use it for

- The title of a page. Use a [heading](heading.md).
- The label of a form field. Use the field's own label.

## Anatomy

1. Hanken Grotesk 600, 15 px, in `muted`.
2. `.kicker` adds upper case and 0.08 em tracking.

## Rules

1. Labels are nouns: "Record", "Tied to", "Latest post".
2. `.kicker` belongs to marketing pages. Products use `.label`.
3. A label never ends with a colon.

## Web

```html
<p class="kicker">How we work</p>
<h2 class="label">Lately</h2>
```

## iOS

A section label is the list's own header style. Elsewhere use `.font(.footnote.weight(.semibold))` in `.secondary`.

## Android

Use `titleSmall` for a section header and `labelMedium` elsewhere, in `loom_muted`.

## Accessibility

- When a label heads a part of the page, make it a heading element so screen readers can move to it.
