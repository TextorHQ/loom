---
title: Button
summary: Starts an action. One main button per screen, quiet buttons for the rest, and word buttons inside text.
group: Actions
status: stable
used-by: website, mordant
---
# Button

Starts an action. One main button per screen, quiet buttons for the rest, and word buttons inside text.

## Use it for

- The one thing a screen is for: "Keep it", "Read the docs", "Create account". That is the main button.
- Other actions a person may take on the same screen: quiet buttons.
- An action inside a sentence or a list of facts, such as "Correct it": a word button.

## Don't use it for

- Going to another page when nothing happens there. Use a [link](link.md).
- Choosing between views or filters. Use [filters](filters.md).
- Turning a setting on and off. Use a [choice](choice.md).

## Anatomy

1. Label: a verb and what it acts on, in sentence case, weight 600.
2. Edge: 1.5 px, in `accent`.
3. Fill: `accent` for the main button, none for quiet and word buttons.
4. Height: 48 px (`--control`). Corner: 2 px.

## Rules

1. One main button per screen. If two actions feel equal, one of them is not the point of the screen.
2. Name the action by what it does: "Forget this memory", not "Submit" or "OK".
3. A button that asks before it acts says so in the next step, not in its label.
4. A pressed toggle, such as "Stop listening", turns its edge and label `bad` and keeps its words.
5. Disabled buttons say why nearby. Prefer leaving a button on and explaining the problem after the press.
6. On a [panel](panel.md) the same classes turn over by themselves. Do not add a panel variant.
7. No icons inside buttons on the web. On iOS and Android, follow the platform.

## Web

```html
<div class="actions">
  <button class="button" type="button">Keep it</button>
  <button class="button button-quiet" type="button">Read the docs</button>
  <button class="button" type="button" disabled>Keep it</button>
  <button class="button button-quiet" type="button" aria-pressed="true">Stop listening</button>
</div>
<p>This memory came from a chat with Bob. <button class="button-word" type="button">Correct it</button></p>
```

A link that looks like a button uses `<a class="button" href="…">`. Wrap a row of buttons in `.actions`. On a phone they stack full width.

## iOS

The main button is `.buttonStyle(.borderedProminent)` with `.tint(Color("AccentColor"))`. All other buttons are system buttons in the app tint. Keep the system's shape and size; do not rebuild the web button.

## Android

The main button is a filled `Button` with `loom_accent` as its container and `loom_on_accent` as its content. All others are Material `OutlinedButton` or `TextButton` as they come.

## Accessibility

- Use `<button>` for actions and `<a>` for places. Never a `<div>` with a click handler.
- The hit area is at least 48 px tall on the web and 44 pt or 48 dp on phones.
- Focus shows the shared 2 px ring, offset 3 px.
- A toggle sets `aria-pressed`. A button that only shows an icon (phones only) has a label for screen readers.
