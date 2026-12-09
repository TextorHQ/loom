---
title: Table
summary: Rows and columns of facts, under an ink rule, parted by hairlines.
group: Content
status: stable
used-by: website, mordant
---
# Table

Rows and columns of facts, under an ink rule, parted by hairlines.

## Use it for

- Data a person compares across rows: agents and their grants, usage, the three ways to run Textor.

## Don't use it for

- Layout.
- One column of name and value. Use [facts](facts.md).

## Anatomy

1. A 1.5 px ink rule on top.
2. Header cells: 15 px, weight 600, `muted`.
3. Rows: 12 px above and below, a hairline under each.
4. Numbers: right aligned, tabular figures, with `.num`.
5. A wide table sits in `.scroll` and scrolls sideways.

## Rules

1. Every column has a header.
2. Put the column a person scans first on the leading edge.
3. No zebra stripes, no fills, no vertical lines.

## Web

```html
<div class="scroll">
  <table class="table">
    <caption>Agents</caption>
    <thead><tr><th scope="col">Agent</th><th scope="col">May</th><th scope="col" class="num">Recalls today</th></tr></thead>
    <tbody>
      <tr><td>Claude at home</td><td>Recall, remember</td><td class="num">42</td></tr>
      <tr><td>Cursor</td><td>Recall</td><td class="num">7</td></tr>
    </tbody>
  </table>
</div>
```

## iOS

Use `Table` on iPad and a `List` with a row per item on iPhone.

## Android

Use a `LazyColumn` of rows. On wide windows, columns may line up as a table.

## Accessibility

- Header cells are `th` with `scope`. A `caption` names the table.
- A `.scroll` wrapper that scrolls gets `tabindex="0"` and a label so keyboards can reach it.
