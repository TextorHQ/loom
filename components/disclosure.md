---
title: Disclosure
summary: Holds a second step under its own name, such as a form to correct something, until a person opens it.
group: Actions
status: stable
used-by: mordant
---
# Disclosure

Holds a second step under its own name, such as a form to correct something, until a person opens it.

## Use it for

- An action that needs more input before it runs: "Correct it", "Forget it for good".
- Details most people skip, such as a long record of changes.

## Don't use it for

- Anything a person needs to read to use the screen. Put it on the screen.
- Navigation. Use a [link](link.md).

## Anatomy

1. Summary: the action's name, weight 600, in `accent`, with a plus that turns to a minus when open.
2. Body: what the action needs, under the summary.
3. `.disclosure-danger` turns the summary `muted`, for actions that destroy something.

## Rules

1. The summary is a verb phrase that says what opening it leads to.
2. A destructive action goes last, under a hairline, and still asks before it acts.
3. Never nest a disclosure in a disclosure.

## Web

```html
<details class="disclosure">
  <summary>Correct it</summary>
  <label class="field"><span class="field-label">What should it say</span><textarea class="textarea textarea-serif">Bob prefers tea in the morning.</textarea></label>
</details>
<details class="disclosure disclosure-danger">
  <summary>Forget it for good</summary>
  <p>Forgetting removes this memory and its traces. It cannot be undone.</p>
</details>
```

## iOS

Use `DisclosureGroup` for details. For an action, push a sheet with the form instead.

## Android

Use an expandable row with `AnimatedVisibility`, or open a bottom sheet for an action.

## Accessibility

- `<details>` and `<summary>` are keyboard and screen reader ready. Do not rebuild them with `div`s.
- The summary row is at least 44 px tall.
