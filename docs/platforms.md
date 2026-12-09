# Platforms

Some things are the same on every platform. Everything else belongs to the platform, and we use it as it comes.

| Ours, the same everywhere | Theirs, native on each platform |
| --- | --- |
| The palette and its light and dark values | Navigation: tab bar, navigation bar, rail, back |
| Fraunces for titles on the web; serif for content everywhere | The sans face for interface text on phones, and its sizes |
| The needle, the stitch, the logo files | Buttons, fields, switches, menus, sheets, dialogs |
| The ink main button | Bar and sheet materials, such as Liquid Glass |
| The words | Icons: SF Symbols and Material Symbols |
| A product's own parts, such as Mordant's thread | Filters and pickers |
| | Gestures, haptics, keyboard and dictation |
| | All motion beyond a product's one named motion |
| | Corner shapes of controls |
| | Text size, contrast and motion settings |

When a choice is not in the left column, do what the platform does.

## Web

1. Load `css/loom.css`, or `dist/tokens.css` plus `css/base.css` and the components you use.
2. Colours are CSS custom properties with `light-dark()`. Set `data-theme="light"` or `"dark"` on `html` to override the system.
3. Use the class names in the [catalog](../components/README.md). Loom owns them: a product does not reuse them for something else.

## iOS

1. Copy `dist/ios/Loom.xcassets` into the app. It holds every role as `Loom<Role>` with light and dark values, and names the accent `AccentColor`, so the app tint is ours with no code.
2. SwiftUI, iOS 26 and later. Leave bars and sheets to the system: do not tint a bar or set its background. Content scrolls on `LoomPaper` under the system's glass.
3. Use text styles, never point sizes. `.fontDesign(.serif)` on content and screen titles.
4. Honour Dynamic Type, Reduce Motion, Reduce Transparency, Increase Contrast and Bold Text. Standard controls do this for free.

## Android

1. Copy `dist/android/res` into the app. It holds every role as `loom_<role>`, with dark values under `values-night`.
2. Jetpack Compose and Material 3. Build a fixed `ColorScheme` from the map below. Dynamic colour is off: a palette from the wallpaper would blur what colours mean.
3. Draw edge to edge, support predictive back, and lay out for any window size.
4. Use Material type roles. `FontFamily.Serif` on content and screen titles.

| Material role | Loom role |
| --- | --- |
| `background`, `surface` | `paper` |
| `surfaceContainerLow` | `raised` |
| `surfaceContainer`, `surfaceContainerHigh` | `card` |
| `surfaceContainerHighest` | `card-raised` |
| `onBackground`, `onSurface` | `ink` |
| `onSurfaceVariant`, `secondary` | `muted` |
| `outline` | `line-strong` |
| `outlineVariant` | `line` |
| `primary`, `tertiary` | `accent` |
| `onPrimary`, `onTertiary` | `on-accent` |
| `primaryContainer`, `secondaryContainer` | `selected` |
| `onPrimaryContainer`, `onSecondaryContainer` | `ink` |
| `error` | `bad` |
