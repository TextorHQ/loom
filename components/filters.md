---
title: Filters
summary: Plain text links that narrow a list or switch its view. The current one is underlined in ink.
group: Navigation
status: stable
used-by: mordant
---
# Filters

Plain text links that narrow a list or switch its view. The current one is underlined in ink.

## Use it for

- Narrowing a list by kind, state or time: "All", "Facts", "Waiting".
- Switching between views of the same thing: "Thread", "Strata", "Weave".

## Don't use it for

- Moving between places. Use the [navigation bar](nav-bar.md).
- Settings. Use a [choice](choice.md).

## Anatomy

1. Links in a row, 15 px, `muted`, 24 px apart, each 44 px tall.
2. Current: `ink`, weight 600, a 2 px ink line under it.

## Rules

1. Filters are links, so each filtered view has its own address a person can share.
2. Show the count beside a filter only when it helps decide.
3. One row of filters per list. Two rows means one of them is a view, not a filter.

## Web

```html
<nav aria-label="Filter memories">
  <div class="filters">
    <a href="#" aria-current="true">All</a>
    <a href="#">Episodes</a>
    <a href="#">Facts</a>
    <a href="#">Waiting</a>
  </div>
</nav>
```

## iOS

Use a segmented `Picker` for views and a `Menu` for filters.

## Android

Use a segmented button row for views and Material filter chips for filters.

## Accessibility

- The current filter sets `aria-current="true"`.
- The underline, not colour alone, marks the current filter.
