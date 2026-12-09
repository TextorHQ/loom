---
title: Page
summary: The frame of a page. A centred container with a gutter, and a reading column no wider than 680 px.
group: Layout
status: stable
used-by: website, mordant
---
# Page

The frame of a page. A centred container with a gutter, and a reading column no wider than 680 px.

## Use it for

- `.container`: the outer frame of every web page, up to 1280 px wide.
- `.column`: any block of reading text, form or list a person reads down.
- `.page-head`: the title and lead at the top of a plain page.
- `.stack`: a column of parts with 24 px between them.

## Don't use it for

- Phone apps. They use the platform's own margins and readable width.

## Anatomy

1. Gutter: 48 px, 32 px under 960 px, 20 px under 640 px.
2. Container: 1280 px at most.
3. Column: 680 px at most. Beyond that, leave the rest as paper.

## Rules

1. Space comes from the scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Never a number between.
2. Space between things says how they belong together. Related things sit closer than unrelated ones.
3. Text never runs wider than the column, even on a wide screen.

## Web

```html
<div class="column">
  <div class="page-head">
    <h2 class="page-title">Settings</h2>
    <p class="lead">Agents, grants and where your memory lives.</p>
  </div>
  <div class="stack">
    <p>Each agent has its own token and grant.</p>
    <p>Change a grant at any time. The agent sees the change on its next call.</p>
  </div>
</div>
```

## iOS

Use the system's layout margins and `.containerRelativeFrame` or `readableContentGuide` for text width.

## Android

Use `WindowSizeClass`. On wide windows, cap the reading column at 680 dp and centre it.

## Accessibility

- Layout reflows to one column at 320 px wide with no sideways scroll (WCAG 1.4.10).
