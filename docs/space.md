# Space and shape

## Space

<!-- tokens:space -->
| Token | px |
| --- | --- |
| `--space-1` | 4 |
| `--space-2` | 8 |
| `--space-3` | 12 |
| `--space-4` | 16 |
| `--space-5` | 24 |
| `--space-6` | 32 |
| `--space-7` | 48 |
| `--space-8` | 64 |
| `--space-9` | 96 |
| `--space-10` | 128 |
<!-- /tokens:space -->

Use only these steps, as `--space-1` to `--space-10`, in px on the web, pt on iOS and dp on Android. Space says how things belong together: related things sit closer than unrelated ones.

## Sizes

<!-- tokens:size -->
| Token | px |
| --- | --- |
| `--tap` | 44 |
| `--control` | 48 |
| `--measure` | 680 |
| `--container` | 1280 |
| `--gutter` | 48 |
| `gutter-tablet` | 32 |
| `gutter-phone` | 20 |
| `--rail` | 88 |
| `--stitch` | 3 |
| `target-ios` | 44 |
| `target-android` | 48 |
<!-- /tokens:size -->

- The gutter is 48 px, 32 px under 960 px, and 20 px under 640 px.
- The rail is 88 px, 64 px and 36 px at the same widths.

## Lines and corners

<!-- tokens:stroke -->
| Token | px |
| --- | --- |
| `--stroke-hair` | 1 |
| `--stroke-strong` | 1.5 |
| `--stroke-focus` | 2 |
| `--stroke-underline` | 1 |
| `--stroke-underline-hover` | 2 |
| `--corner` | 10 |
| `--surface` | 16 |
| `--round` | 999 |
<!-- /tokens:stroke -->

- Corners are soft. Controls, fields and focus rings take `--corner`. Cards, panels, notes and code blocks take `--surface`. Round (`--round`) is for the [tag](../components/tag.md), dots and the [agent](../components/agent.md).
- A part inside a surface takes a smaller corner than the surface, so the two curves sit evenly.
- On phones, controls keep the platform's corners.
