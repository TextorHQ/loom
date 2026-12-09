---
title: Prose
summary: Long reading such as a post, a docs page or a value, set at a comfortable width and size.
group: Text
status: stable
used-by: website, mordant
---
# Prose

Long reading such as a post, a docs page or a value, set at a comfortable width and size.

## Use it for

- Blog posts, docs pages, the values, release notes. Anything rendered from Markdown.

## Don't use it for

- Interface text in a product, such as settings or a memory's record.

## Anatomy

1. 19 px on a 1.7 line, 17 px on a phone. At most 68 characters a line.
2. 24 px between blocks. Headings get more space above than below.
3. Lists keep their bullets and numbers. Quotes sit behind a 3 px ink stitch, in serif.

## Rules

1. One idea per paragraph. Short paragraphs.
2. Headings inside prose start at `h2`.
3. Code in a sentence uses `code`. Longer code uses a block. See [code](code.md).
4. Follow [words](../docs/words.md): short words, active voice, no stale figures of speech.

## Web

```html
<div class="prose">
  <h2>Why memory needs a rule</h2>
  <p>An agent that remembers can also repeat. Mordant checks who will see an answer before it recalls anything.</p>
  <ul>
    <li>Every memory keeps the people who could see it.</li>
    <li>Every recall is logged.</li>
  </ul>
  <blockquote><p>Memory belongs to the people it describes.</p></blockquote>
</div>
```

## iOS

Render Markdown with `Text(AttributedString(markdown:))` at `.body`. Keep the system's line spacing.

## Android

Render with the platform's text and `bodyLarge`. Keep paragraphs apart by 16 dp.

## Accessibility

- The measure and line height keep long text readable for people with low vision or dyslexia.
- Text scales with the reader's settings: sizes are in `rem`.
