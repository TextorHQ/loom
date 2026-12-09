---
title: Navigation bar
summary: The top of every web page. The logo on the leading edge, then a few places.
group: Navigation
status: stable
used-by: website, mordant
---
# Navigation bar

The top of every web page. The logo on the leading edge, then a few places.

## Use it for

- Moving between the main places of a site or web app: three to five of them.

## Don't use it for

- Actions. A sign-out lives in Settings.
- Phone apps: they use the platform's tab bar or navigation bar.

## Anatomy

1. Home: the logo at 32 px tall, linking home. See [logo](logo.md).
2. Places: 15 px text in `muted`, each 44 px tall.
3. Current place: `ink`, weight 600, underlined. No fill, no pill.

## Rules

1. Three to five places. More means the product needs fewer places, not a longer bar.
2. Place names are nouns a person would use: "Mind", "Settings", "Blog".
3. The current place sets `aria-current="page"`.
4. On a narrow screen the places wrap under the logo. Do not hide them behind a menu button unless there are more than five.

## Web

```html
<nav class="nav-bar" aria-label="Mordant">
  <a class="nav-bar-home" href="#"><span class="title">Mordant</span></a>
  <ul>
    <li><a href="#" aria-current="page">Ramble</a></li>
    <li><a href="#">Mind</a></li>
    <li><a href="#">Settings</a></li>
  </ul>
</nav>
```

The example shows the name as text; a real bar shows the logo file.

## iOS

Use `TabView` for the main places. Leave bars and their glass to the system; do not tint a bar.

## Android

Use `NavigationSuiteScaffold`: a bar on phones, a rail on wide screens.

## Accessibility

- The bar is a `nav` with a label. A [skip link](skip-link.md) comes before it.
- Every place is 44 px tall.
