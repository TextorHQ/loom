---
title: Lead
summary: The sentence or two under a title that says what the page is for.
group: Text
status: stable
used-by: website, mordant
---
# Lead

The sentence or two under a title that says what the page is for.

## Use it for

- The first lines of a page or a section, right under its heading.

## Don't use it for

- Body text. A lead is one short paragraph, never a whole section.
- Small print. Use `.muted` text at `--text-sm`.

## Anatomy

1. Hanken Grotesk 400, 19 to 23 px, line 1.5, in `muted`.
2. At most 52 characters wide.
3. Links inside it are `ink`.

## Rules

1. One lead per page or section.
2. Say what the page holds or what a person can do here. Do not repeat the title.
3. Two sentences at most.

## Web

```html
<h2 class="page-title">Mordant</h2>
<p class="lead">Memory your agents can rely on, on your terms. Run it on your own machines, or let us host it.</p>
```

## iOS

Use `.font(.title3)` with `.foregroundStyle(.secondary)` under the screen title.

## Android

Use `bodyLarge` in `loom_muted`.

## Accessibility

- `muted` meets 4.5:1 on every ground, so the lead stays readable at its size.
