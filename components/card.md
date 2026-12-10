---
title: Card
summary: One whole thing a person can open, raised one level with a hairline edge. Never a shadow.
group: Layout
status: stable
used-by: website
---
# Card

One whole thing a person can open, raised one level with a hairline edge. Never a shadow.

## Use it for

- A short set of things of the same kind, side by side: research questions, projects.
- `.card-slot`: a dashed place for something that is coming, such as the next project.

## Don't use it for

- Lists of many things. Use an [entry list](entry-list.md) or a [table](table.md).
- Grouping form fields or settings.
- Anything in a product's working screens. Mordant shows memories on a thread, not in cards.

## Anatomy

1. Ground: `card`, one level above the page. `card-raised` under the pointer.
2. Edge: 1 px `line`. Corner 16 px (`--surface`). Padding 24 px.
3. Content: a [title](heading.md), a line or two, and at most one link.

## Rules

1. Cards in a row are the same kind and about the same length.
2. A card has one link, its title. Two links means two cards, or a page.
3. Never a shadow. Depth comes from steps of grey.

## Web

```html
<ul class="cards">
  <li class="card"><h3 class="title"><a href="#">What should an agent forget?</a></h3><p class="muted">Keeping everything is not memory. We test what to let go.</p></li>
  <li class="card"><h3 class="title"><a href="#">Who may see a memory?</a></h3><p class="muted">A memory carries the people who could see it when it was made.</p></li>
  <li class="card-slot"><p class="title">Next project</p><p>Planned for 2027.</p></li>
</ul>
```

## iOS

Not used. Use a `List` section.

## Android

Not used in apps. Use a list.

## Accessibility

- The title is a heading with the card's one link, so screen readers can list cards by heading.
