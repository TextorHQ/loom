---
title: Logo
summary: "The Textor needle, or a project's own mark beside its name, from the logo files, at a set height."
group: Brand
status: stable
used-by: website, mordant
---
# Logo

The Textor needle, or a project's own mark beside its name, from the logo files, at a set height.

## Use it for

- The home link in the [navigation bar](nav-bar.md) at 32 px.
- The [footer](footer.md) at 28 px.
- App icons and avatars, from the brand files as they are.

## Don't use it for

- Decoration, or more than once per screen outside the footer.

## Anatomy

1. Symbol: the needle through cloth, on a 64 grid.
2. Name: Fraunces SemiBold capitals, tracking +10, outlined. In the Textor lockup, the eye of the needle is cut through the first T.
3. Each project has its own mark in the needle's style, on the same grid and the same cloth line: Mordant's drop, Loom's warp. Its lockup has the same geometry as Textor's, with the name in Fraunces SemiBold, mixed case.

## Rules

1. Use the files. Never redraw, stretch, tilt, recolour or add an effect.
2. Primary (Ink) on light grounds; reversed (Paper) on dark. Swap with `.only-light` and `.only-dark`.
3. Clear space is the width of the needle on every side.
4. Below 110 px wide, use the symbol alone.
5. The needle never takes a colour. A product's hues never touch it.

## Web

```html
<img class="logo only-light" src="/brand/primary.svg" alt="Textor">
<img class="logo only-dark" src="/brand/reversed.svg" alt="Textor">
<img class="logo logo-lg only-light" src="/brand/symbol.svg" alt="Textor needle">
<img class="logo logo-lg only-dark" src="/brand/symbol-paper.svg" alt="Textor needle">
```

The light file shows on light grounds and the reversed one on dark, with `.only-light` and `.only-dark`.

## iOS

The app icon comes from the brand files. Inside the app, the name in a bar is the system title.

## Android

The adaptive icon comes from the brand files: the needle on the foreground layer, Ink on the background.

## Accessibility

- The logo image's alt text is the name: "Textor" or "Mordant". Inside a home link, that is the link's name.
