---
title: Panel
summary: An inverted block for the one thing a page most wants a person to see. Every component inside it turns over by itself.
group: Layout
status: stable
used-by: website, mordant
---
# Panel

An inverted block for the one thing a page most wants a person to see. Every component inside it turns over by itself.

## Use it for

- A project on the Textor site.
- The closing ask on a front page.
- Code a person should copy first, with `.code-panel`.

## Don't use it for

- More than two blocks on one screen. If everything is a panel, nothing is.
- Products' working screens. A product screen is text on paper.

## Anatomy

1. Ground: `panel`, which is Ink on light pages and Graphite on dark ones.
2. Text: `on-panel`; secondary text `on-panel-muted`; hairlines `panel-line`.
3. 32 px padding, 24 px on phones. 16 px corner (`--surface`).
4. Inside, the colour roles are reassigned, so a [button](button.md), [link](link.md) or [facts](facts.md) list needs no panel variant.

## Rules

1. One or two panels per page.
2. No shadow, no gradient, no picture behind it.
3. Do not put a panel inside a panel or a card.

## Web

```html
<article class="panel">
  <h2 class="section-title">Mordant</h2>
  <p class="lead">Memory your agents can rely on, on your terms.</p>
  <dl class="facts"><div><dt>Code</dt><dd><a href="#">TextorHQ/mordant</a></dd></div></dl>
  <div class="actions"><a class="button" href="#">Read the docs</a><a class="button button-quiet" href="#">Run it yourself</a></div>
</article>
```

## iOS

Not used in apps. Screens stay on paper.

## Android

Not used in apps. Screens stay on paper.

## Accessibility

- Every role on a panel meets the same floors as on paper: checked in the tests.
- Focus rings turn to `on-panel` with the rest.
