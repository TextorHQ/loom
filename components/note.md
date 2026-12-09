---
title: Note
summary: Something a person should know before going on, on a raised ground with a stitch down its leading edge.
group: Feedback
status: stable
used-by: website, mordant
---
# Note

Something a person should know before going on, on a raised ground with a stitch down its leading edge.

## Use it for

- A warning before a step that cannot be undone.
- A fact that changes how a person reads the page: "Your ramble is sent to the model named below."

## Don't use it for

- Errors from a form. Use a [message](message.md) by the field.
- Decoration, or a tip that most people do not need.

## Anatomy

1. Ground: `raised`. A 3 px ink stitch on the leading edge.
2. Optional title, weight 600, then one or two sentences.
3. No icon.

## Rules

1. One note per screen.
2. Say what happens and what to do: "Forgetting cannot be undone. Export first if you may want it back."
3. Notes do not have kinds or colours. The words say how serious it is.

## Web

```html
<aside class="note">
  <p class="note-title">Forgetting cannot be undone</p>
  <p>The memory and its traces are removed for good. Export first if you may want it back.</p>
</aside>
```

## iOS

Use a `Section` footer, or a plain `Text` with `.secondary` above the action.

## Android

Use a plain `Text` above the action, or a Material `Card` with no elevation if it must stand apart.

## Accessibility

- Use `aside` for a note beside the content, or a plain `p` when it is part of the flow.
