---
title: Tag
summary: One word about a thing's state, such as Planned or Active, in an outlined capsule.
group: Content
status: stable
used-by: website
---
# Tag

One word about a thing's state, such as Planned or Active, in an outlined capsule.

## Use it for

- The state of a project or a release on a site.

## Don't use it for

- Kinds or categories in a product. Write the word in the meta line instead.
- Anything a person clicks. A tag is never a button.
- Products' working screens. Mordant's rule is no pills: its states are words in the meta line.

## Anatomy

1. A 1.5 px `line-strong` edge, fully round corners, 4 by 12 px padding.
2. One word, 15 px, weight 600, `ink`.
3. Active things add a solid dot before the word.

## Rules

1. One word. Sentence case.
2. No fill and no hue. The word carries the meaning.
3. One tag per thing.

## Web

```html
<p class="actions"><span class="tag">Planned</span> <span class="tag" data-state="active">Active</span> <span class="tag">Archived</span></p>
```

## iOS

Not used in apps. Write the state as a word.

## Android

Not used in apps. Write the state as a word.

## Accessibility

- The dot is decoration; the word says the state.
