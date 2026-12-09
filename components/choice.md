---
title: Choice
summary: Checkboxes and radio buttons, the browser's own, tinted ink.
group: Forms
status: stable
used-by: mordant
---
# Choice

Checkboxes and radio buttons, the browser's own, tinted ink.

## Use it for

- Turning one thing on or off: a checkbox.
- Picking one of five or fewer: radio buttons in a group.
- Picking any number from a short list: checkboxes in a group.

## Don't use it for

- Settings that act at once: on phones use the platform's switch.
- More than five options: use a select in a [field](field.md).

## Anatomy

1. Control: the platform's own, 20 px, tinted `accent`.
2. Label: beside it, in `ink`. The whole row is 44 px tall and clickable.
3. Group: a `fieldset` with a `legend`.

## Rules

1. Labels say what is true when the box is ticked: "Let this agent forget", not "Forgetting".
2. Do not pre-tick a choice that shares or keeps more than the person asked for.

## Web

```html
<fieldset class="choices">
  <legend>This agent may</legend>
  <label class="choice"><input type="checkbox" checked> Recall memories</label>
  <label class="choice"><input type="checkbox" checked> Remember new things</label>
  <label class="choice"><input type="checkbox"> Forget memories</label>
</fieldset>
<fieldset class="choices">
  <legend>Classification</legend>
  <label class="choice"><input type="radio" name="c" checked> Internal</label>
  <label class="choice"><input type="radio" name="c"> Confidential</label>
</fieldset>
```

## iOS

Use `Toggle` for on and off, and `Picker` for one of several. iOS has no checkbox; do not draw one.

## Android

Use Material `Checkbox`, `RadioButton` and `Switch` as they come, in rows 48 dp tall.

## Accessibility

- Native inputs give keyboard and screen reader support for free. Do not hide them to draw your own.
- The label is part of the hit area.
