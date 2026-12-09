---
title: Stat
summary: A number that matters, large, with what it counts written under it.
group: Content
status: stable
used-by: mordant
---
# Stat

A number that matters, large, with what it counts written under it.

## Use it for

- A few counts at the top of a page: memories held, recalls today, agents.

## Don't use it for

- Trends. A number alone does not show change; use a chart in the product.
- More than four numbers in a row.

## Anatomy

1. Value: Fraunces 600, 28 px, tabular figures, `ink`.
2. Label: 15 px, `muted`, under the value.

## Rules

1. Say exactly what is counted: "Memories held", not "Memories".
2. Round only when the exact number does not matter, and say so: "About 12,000".

## Web

```html
<div class="stats">
  <p><span class="stat-value">1,204</span>Memories held</p>
  <p><span class="stat-value">42</span>Recalls today</p>
  <p><span class="stat-value">3</span>Agents</p>
</div>
```

## iOS

Use `LabeledContent` or a `VStack` with `.font(.title.monospacedDigit())`.

## Android

Use `headlineSmall` with `fontFeatureSettings = "tnum"` and a `labelMedium` under it.

## Accessibility

- Value and label are one paragraph, so they are read together.
