---
title: Empty state
summary: What a place shows before it has anything. What will be here, and the one thing to do.
group: Feedback
status: stable
used-by: website, mordant
---
# Empty state

What a place shows before it has anything. What will be here, and the one thing to do.

## Use it for

- A list or view with nothing in it yet: no memories, no posts.

## Don't use it for

- Errors. Say what went wrong in a [message](message.md).

## Anatomy

1. Title: what is missing, in plain words.
2. One or two lines: what will appear here and how.
3. At most one action.

## Rules

1. No pictures, no jokes.
2. Say how the place fills: "An agent builds on this when it consolidates."

## Web

```html
<div class="empty">
  <p class="empty-title">No memories yet</p>
  <p>Memories appear here when an agent remembers something, or when you ramble.</p>
  <a class="button" href="#">Ramble</a>
</div>
```

## iOS

Use `ContentUnavailableView` with a title, a description and one action.

## Android

Use a centred `Column` with `titleMedium`, `bodyMedium` and one button.

## Accessibility

- The title is text, not an image, so it is read aloud.
