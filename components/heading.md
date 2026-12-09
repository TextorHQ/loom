---
title: Heading
summary: Names a page or a part of it, in Fraunces 600. The class sets the size; the element sets the level.
group: Text
status: stable
used-by: website, mordant
---
# Heading

Names a page or a part of it, in Fraunces 600. The class sets the size; the element sets the level.

## Use it for

- The page title: `.page-title`, or `.display` on a front page.
- The head of a section: `.section-title` on a site, `.title` inside a product.
- The name of a card, a panel or an entry: `.title`.

## Don't use it for

- Labels over a group of fields or a list inside a product. Use a [label](label.md).
- Emphasis inside text. Use weight 600.

## Anatomy

| Class | Size | Line |
| --- | --- | --- |
| `.display` | 48 to 112 px, with the window | 1.0 |
| `.page-title` | 40 to 72 px | 1.04 |
| `.section-title` | 36 to 60 px | 1.08 |
| `.title` | 22 to 28 px | 1.2 |

## Rules

1. One `h1` per page. Levels go down in order; do not skip from `h2` to `h4`.
2. A heading says what the part holds, in plain words. Write it as a sentence a person could say aloud.
3. Sentence case. No full stop, unless the heading is a full sentence on a front page.
4. Keep a heading to a short line: the classes cap its width so it breaks in a good place.
5. Fraunces is only ever weight 600. Do not fake bold or italic.

## Web

```html
<h2 class="page-title">Memory for agents, built in the open</h2>
<h3 class="section-title">What we research</h3>
<h4 class="title">How agents forget</h4>
```

The example starts at `h2` because this page already has its `h1`. On a real page the title is the `h1`.

## iOS

Use the system serif with a text style: `.font(.largeTitle).fontDesign(.serif)` for a screen title, `.title2` for a part. Navigation bar titles stay the system's own.

## Android

Use `FontFamily.Serif` with a Material type role: `headlineMedium` for a screen title, `titleLarge` for a part.

## Accessibility

- Screen readers move by heading, so levels must follow the page's outline.
- Headings scale with the window but never below 22 px.
