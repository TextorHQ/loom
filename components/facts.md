---
title: Facts
summary: Names and values in rows, such as a project's code, its latest post, or a memory's record.
group: Content
status: stable
used-by: website, mordant
---
# Facts

Names and values in rows, such as a project's code, its latest post, or a memory's record.

## Use it for

- Details about one thing: kind, source, dates, links.
- `.facts-inline`: a few short facts on one line, such as a post's kind and date.

## Don't use it for

- Comparing many things. Use a [table](table.md).

## Anatomy

1. A definition list. Each fact is a `div` holding a `dt` and a `dd`.
2. Name: `muted`, in a 144 px column. Value: `ink`.
3. On phones the name sits above the value.

## Rules

1. Names are nouns: "Kind", "Source", "Published".
2. Leave out a fact with no value. Never show a dash or "None".
3. Dates are written out: "9 December 2026".

## Web

```html
<dl class="facts">
  <div><dt>Kind</dt><dd>Fact</dd></div>
  <div><dt>Source</dt><dd><a href="#">Chat with Bob</a></dd></div>
  <div><dt>Recalled</dt><dd>12 times, last on 8 December 2026</dd></div>
</dl>
<dl class="facts facts-inline">
  <div><dt>Kind</dt><dd>Update</dd></div>
  <div><dt>Published</dt><dd>9 December 2026</dd></div>
</dl>
```

## iOS

Use `LabeledContent` in a `Form` or `List`.

## Android

Use a `ListItem` with `overlineContent` for the name, or two `Text`s in a row.

## Accessibility

- `dl`, `dt` and `dd` let screen readers read each name with its value.
