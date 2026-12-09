---
title: Link
summary: Takes a person to another place. Told by its underline, never by colour alone.
group: Text
status: stable
used-by: website, mordant
---
# Link

Takes a person to another place. Told by its underline, never by colour alone.

## Use it for

- Going to another page, section or site.
- "More" links at the end of a section, with `.link-more`.

## Don't use it for

- Starting an action that changes something. Use a [button](button.md), or a word button inside text.

## Anatomy

1. Text in `accent`, which is ink: the brand has no link hue.
2. Underline 1 px, offset 0.18 em. 2 px on hover.

## Rules

1. The link text says where it goes: "Read the values", not "click here" or "learn more".
2. Every link is underlined, in text and in lists. Navigation bars and filters are the only exceptions, because their place on the screen shows they are links.
3. A link to another site says so in its text when it matters, such as "on GitHub".
4. Do not open new tabs. The person decides.

## Web

```html
<p>Textor publishes its work. Read <a href="#">the seven values</a> to see how.</p>
<a class="link-more" href="#">All posts</a>
```

## iOS

Use `Link` or a tappable `Text` with the app tint. Underline links inside running text with `.underline()`.

## Android

Use `LinkAnnotation.Url` inside `Text`, styled with `TextDecoration.Underline` and `loom_accent`.

## Accessibility

- The underline carries the meaning, so a person who cannot see the difference between ink and muted can still find links.
- Link text makes sense out of context, because screen readers list links on their own.
