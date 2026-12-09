# Accessibility

Loom aims for WCAG 2.2 AA everywhere, and AAA for body text contrast. These are floors. Where a test checks one, it says so.

## Checked by the tests

- Text contrast is 4.5:1 or more on every ground it sits on, body text 7:1, in both themes.
- Edges a person must see, such as a field's border, are 3:1 or more.
- On a panel, every reassigned role meets the same floors.
- Reduced motion removes every transition and animation.

## Checked in review

- **Keyboard.** Everything works by keyboard, in a sensible order, with the 2 px focus ring visible. No keyboard traps.
- **Targets.** 44 px on the web and iOS, 48 dp on Android, including links in navigation and filters.
- **Structure.** One `h1`. Headings in order. Landmarks: `header`, `nav` with a label, `main`, `footer`. A skip link first.
- **Names.** Every control has a name a screen reader can read. Every image has alt text, or `alt=""` if it adds nothing.
- **Colour.** No meaning carried by colour alone. Links are underlined. States are words.
- **Reflow.** Pages work at 320 px wide and at 200% text size with no sideways scroll, except tables and code, which scroll on their own.
- **Text size.** Sizes are in `rem` on the web and text styles on phones, so a person's setting scales them.
- **Time.** Nothing disappears on a timer. Nothing autoplays.
- **Forms.** Labels are visible. Errors say what is wrong and how to fix it, and are tied to the field.

## Tools

- `npm test` for contrast and tokens.
- [axe](https://github.com/dequelabs/axe-core) on every docs page, in light and dark, before a release.
- VoiceOver and TalkBack on a real phone before a phone release.
