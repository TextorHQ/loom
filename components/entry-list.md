---
title: Entry list
summary: A list of things to open, such as posts or releases. Under an ink rule, parted by hairlines, the whole row is the link.
group: Content
status: stable
used-by: website
---
# Entry list

A list of things to open, such as posts or releases. Under an ink rule, parted by hairlines, the whole row is the link.

## Use it for

- Blog posts, release notes, docs pages in a section.

## Don't use it for

- Memories. Mordant shows them on its thread.
- Data to compare. Use a [table](table.md).

## Anatomy

1. A 1.5 px ink rule on top. A hairline under each row.
2. Title: Fraunces 600, 22 to 28 px. Underlined on hover.
3. Description: one or two lines, `muted`.
4. Meta: kind and date, 15 px, `muted`, on the trailing edge. Under the title on phones.

## Rules

1. Newest first.
2. The description says what a reader learns, not what the post is: "Why recall checks happen inside the SQL query".
3. One link per row: the row itself.

## Web

```html
<ul class="entries">
  <li><a href="#">
    <span class="entry-title">Mordant v0.1</span>
    <span class="entry-desc">The recall check, the API and the web app work. What comes next.</span>
    <span class="entry-meta"><span>Release</span><time datetime="2026-12-08">8 December 2026</time></span>
  </a></li>
  <li><a href="#">
    <span class="entry-title">Why recall checks happen inside the query</span>
    <span class="entry-desc">Filtering after the search leaks. Filtering inside it does not.</span>
    <span class="entry-meta"><span>Decision</span><time datetime="2026-12-06">6 December 2026</time></span>
  </a></li>
</ul>
```

## iOS

Use a `List` with a `NavigationLink` per row.

## Android

Use a `LazyColumn` of `ListItem`s.

## Accessibility

- The link's text is the title, description and meta in order, so it reads well on its own.
