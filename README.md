# Loom

The design system Textor and its projects share: one set of tokens, components, rules and principles for the Textor website, Mordant, and whatever comes next. People, coding agents and outside contributors all work from it.

*Textor* is Latin for "weaver". A loom holds the threads so every cloth on it comes out true.

**Read it at [loom.textorhq.com](https://loom.textorhq.com).**

## What is in it

| Folder | What it holds |
| --- | --- |
| [`docs/`](docs) | [Principles](docs/principles.md), [rules](docs/rules.md), [colour](docs/color.md), [type](docs/type.md), [space](docs/space.md), [motion](docs/motion.md), [words](docs/words.md), [accessibility](docs/accessibility.md), [platforms](docs/platforms.md), [products](docs/products.md), [agents](docs/agents.md) |
| [`components/`](components) | The catalog: one page per component, each with the same sections |
| [`tokens/tokens.json`](tokens/tokens.json) | Every shared value, once. The source of everything in `dist/` |
| [`css/`](css) | The stylesheet: base, fonts and one file per component |
| [`dist/`](dist) | Generated: `tokens.css`, `tokens.json`, iOS colour assets, Android colour resources |
| [`logo/`](logo) | The Loom mark and lockup, drawn by `scripts/logo.mjs` in the style of the Textor needle |
| [`lib/stitch.mjs`](lib/stitch.mjs) | Draws the running stitch: a sentence in Morse code |
| [`fonts/`](fonts) | Fraunces 600 and Hanken Grotesk 400 and 600, under the SIL Open Font License |
| [`site/`](site) | The docs site, built from the folders above |

## Use it

**Web.** Install from GitHub at an exact tag, then import the stylesheet:

```sh
npm install --save-exact github:TextorHQ/loom#v0.1.0
```

```css
@import "@textorhq/loom";
```

Or import only what you need: `@textorhq/loom/tokens.css`, then `css/base.css` and the components you use.

**iOS.** Copy `dist/ios/Loom.xcassets` into the app. The accent is `AccentColor`, so the app tint is set with no code.

**Android.** Copy `dist/android/res` into the app. Every role is `loom_<role>`, with dark values in `values-night`.

See [platforms](docs/platforms.md) for the rest.

## The rule for products

A product may be stricter than Loom, never looser. Product-only parts and hues, such as Mordant's dyes and its thread, live in the product. See [products](docs/products.md).

## Change it

```sh
npm run build   # rewrite dist/ and the token tables in the docs
npm test        # contrast floors, stale files, every component page complete
cd site && npm ci && npm run dev   # the docs site on localhost
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Agents: read [AGENTS.md](AGENTS.md) and [docs/agents.md](docs/agents.md).

## Licence

Copyright © 2026 Textor and contributors. Code, styles and docs are under the [Apache License 2.0](LICENSE). The fonts are under the SIL Open Font License 1.1 (`fonts/OFL-*.txt`). The Textor, Mordant and Loom names and logos are not covered by either licence.
