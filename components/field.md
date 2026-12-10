---
title: Field
summary: Lets a person type or pick a value. A label above, the box, then a hint or an error.
group: Forms
status: stable
used-by: website, mordant
---
# Field

Lets a person type or pick a value. A label above, the box, then a hint or an error.

## Use it for

- Text a person types: a name, a token, a search.
- Long text: a ramble, a correction. Use the serif variant when the text is a person's own words.
- Picking one value from a list of more than five: a select.

## Don't use it for

- Picking one of five or fewer: use [choices](choice.md).
- Filtering a list: use [filters](filters.md).

## Anatomy

1. Label: 15 px, weight 600, in `ink`. Always visible.
2. Box: 48 px tall, 1.5 px edge in `line-strong`, 10 px corner (`--corner`), `paper` ground.
3. Hint: under the box, 15 px, `muted`.
4. Error: under the box, 15 px, weight 600, `bad`, and the box edge turns `bad`.
5. Serif variant: `.input-serif` and `.textarea-serif`, on `raised`, for memory text, the ramble and the ask field.

## Rules

1. Every field has a visible label. A placeholder is never the label.
2. An error says what is wrong and how to fix it: "The token starts with mdt_. Copy it again from Settings."
3. Check a field when a person leaves it or sends the form, not on every key.
4. Text a person writes about their own life goes in serif. Text for the product, such as a name or a token, stays in sans.

## Web

```html
<label class="field">
  <span class="field-label">Agent name</span>
  <input class="input" type="text" value="Claude at home" aria-describedby="name-hint">
  <span class="field-hint" id="name-hint">People see this name next to what the agent remembers.</span>
</label>
<label class="field">
  <span class="field-label">Token</span>
  <input class="input" type="text" value="abc" aria-invalid="true" aria-describedby="token-error">
  <span class="field-error" id="token-error">The token starts with mdt_. Copy it again from Settings.</span>
</label>
<label class="field">
  <span class="field-label">Kind</span>
  <select class="select"><option>Episodes</option><option>Facts</option></select>
</label>
<label class="field">
  <span class="field-label">Ramble</span>
  <textarea class="textarea textarea-serif">Had coffee with Bob. He is moving to Lisbon in March.</textarea>
</label>
```

## iOS

Use `TextField`, `TextEditor` and `Picker` as they come, inside a `Form` where it fits. Put memory text in `.fontDesign(.serif)`.

## Android

Use Material `OutlinedTextField` with a `label` and `supportingText`. Set `isError` and put the message in `supportingText`.

## Accessibility

- The label is a `<label>` that wraps or points at the box.
- Hints and errors are tied to the box with `aria-describedby`. An error sets `aria-invalid="true"`.
- The box edge meets 3:1 against the ground, so its shape can be seen.
