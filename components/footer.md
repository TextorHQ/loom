---
title: Footer
summary: The foot of every web page. The small logo, a few links and the legal line.
group: Navigation
status: stable
used-by: website, mordant
---
# Footer

The foot of every web page. The small logo, a few links and the legal line.

## Use it for

- Links people look for at the end of a page: code, values, contact, licence.

## Don't use it for

- A second copy of the navigation bar, or a site map.

## Anatomy

1. A hairline above, 48 px of space around.
2. Brand: the logo at 28 px and one line about the project.
3. Links: 15 px, `muted`, 44 px tall.
4. Legal line: full width, last.

## Rules

1. Six links at most.
2. The legal line names the licence and who makes the thing: "Mordant is AGPL-3.0. Made by Textor."

## Web

```html
<footer class="footer">
  <div class="footer-brand"><span class="title">Textor</span><p>A lab for what agents remember.</p></div>
  <nav aria-label="Textor links"><ul><li><a href="#">GitHub</a></li><li><a href="#">Values</a></li><li><a href="#">Contact</a></li></ul></nav>
  <p class="footer-legal">Text CC BY 4.0. Code MIT.</p>
</footer>
```

## iOS

Not used. Put these links in Settings, under About.

## Android

Not used. Put these links in Settings, under About.

## Accessibility

- The footer's links sit in a labelled `nav`.
