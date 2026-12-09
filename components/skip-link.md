---
title: Skip link
summary: The first thing a keyboard reaches on a page. It jumps past the navigation to the content.
group: Navigation
status: stable
used-by: website
---
# Skip link

The first thing a keyboard reaches on a page. It jumps past the navigation to the content.

## Use it for

- Every web page with a navigation bar.

## Don't use it for

- Anything else. It is hidden until it has focus.

## Anatomy

1. A link with `accent` fill and `on-accent` text, in the top corner.
2. Hidden above the page until focused.

## Rules

1. It is the first element in `body`.
2. It points at the `main` element's id.
3. Its text says where it goes: "Skip to the content".

## Web

```html
<a class="skip" href="#main">Skip to the content</a>
```

Press Tab at the top of this page to see it.

## iOS

Not needed. VoiceOver has its own rotor.

## Android

Not needed. TalkBack has its own navigation.

## Accessibility

- Required by WCAG 2.4.1, Bypass Blocks.
