# Colour

Monochrome. Black, white and the greys between them. Depth comes from steps of grey: each level up is one step off the page. No shadows. The only hues that glow are [agent lights](#agent-lights).

## Roles

Use a role, never a palette step or a hex. Each role has a light and a dark value, and pages follow the system setting.

<!-- tokens:color -->
| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| `paper` | paper `#F5F4F2` | black `#0B0A0A` | The ground of every page. Level 0. |
| `raised` | chalk `#ECEAE7` | ink `#161414` | Fields, code, the selected row. Level 1. |
| `card` | white `#FFFFFF` | coal `#232120` | A card on the page. Level 2. |
| `card-raised` | white `#FFFFFF` | graphite `#312E2C` | A menu, or a card under the pointer. Level 3. |
| `selected` | mist `#E2DFDB` | coal `#232120` | The ground of the selected item, one step past raised. |
| `line` | hair `#D6D2CE` | graphite `#312E2C` | Hairlines. Decoration only, never the one carrier of meaning. |
| `line-strong` | pencil `#6B6764` | stone `#8A8582` | An edge a person must see: a field, a dashed slot. 3:1 or more. |
| `ink` | black `#0B0A0A` | paper `#F5F4F2` | Text, the main button, the rule over a table. |
| `muted` | slate `#45413F` | fog `#A8A3A0` | Labels, times, secondary text. |
| `accent` | ink `#161414` | paper `#F5F4F2` | Links, focus, the selected place, the logo. Textor's Ink: the brand has no accent hue. |
| `on-accent` | paper `#F5F4F2` | black `#0B0A0A` | Text on an accent fill. |
| `panel` | ink `#161414` | graphite `#312E2C` | The inverted panel: Ink on light pages, two steps up on dark. |
| `on-panel` | paper `#F5F4F2` | paper `#F5F4F2` | Text on a panel. |
| `on-panel-muted` | fog `#A8A3A0` | fog `#A8A3A0` | Secondary text on a panel. |
| `panel-line` | slate `#45413F` | slate `#45413F` | Hairlines on a panel. |
| `ok` | moss `#2A6A3C` | moss-light `#7CC48A` | The word for success. Colours a word, never replaces it. |
| `bad` | rust `#A12A2A` | rust-light `#E58A8A` | Errors, and recording in progress. Colours a word, never replaces it. |
<!-- /tokens:color -->

## Levels

| Level | Light | Dark | Role |
| --- | --- | --- | --- |
| 0, the page | Paper | Black | `paper` |
| 1, fields and code | Chalk | Ink | `raised` |
| 2, cards | White | Coal | `card` |
| 3, menus and hover | White | Graphite | `card-raised` |

On a dark page each level up is one grey step lighter. On a light page the steps are smaller, because paper is already near white.

## The panel

`panel` turns the page over: Ink on light pages, Graphite on dark ones. Inside `.panel` every role is reassigned (`ink` becomes `on-panel`, `accent` becomes `on-panel`, `on-accent` becomes `panel`, and so on), so any component works on a panel with no variant of its own.

## Contrast

Every pair below is checked in both themes by `npm test`.

<!-- tokens:contrast -->
| Text or mark | Ground | Floor | Light | Dark |
| --- | --- | --- | --- | --- |
| `ink` | `paper` | 7:1 | 17.99:1 | 17.99:1 |
| `ink` | `raised` | 7:1 | 16.47:1 | 16.70:1 |
| `ink` | `card` | 7:1 | 19.77:1 | 14.59:1 |
| `ink` | `card-raised` | 7:1 | 19.77:1 | 12.26:1 |
| `ink` | `selected` | 7:1 | 14.89:1 | 14.59:1 |
| `muted` | `paper` | 4.5:1 | 9.18:1 | 7.92:1 |
| `muted` | `raised` | 4.5:1 | 8.40:1 | 7.35:1 |
| `muted` | `card` | 4.5:1 | 10.09:1 | 6.42:1 |
| `muted` | `card-raised` | 4.5:1 | 10.09:1 | 5.40:1 |
| `muted` | `selected` | 4.5:1 | 7.60:1 | 6.42:1 |
| `accent` | `paper` | 4.5:1 | 16.70:1 | 17.99:1 |
| `accent` | `raised` | 4.5:1 | 15.28:1 | 16.70:1 |
| `accent` | `card` | 4.5:1 | 18.35:1 | 14.59:1 |
| `on-accent` | `accent` | 4.5:1 | 16.70:1 | 17.99:1 |
| `on-panel` | `panel` | 7:1 | 16.70:1 | 12.26:1 |
| `on-panel-muted` | `panel` | 4.5:1 | 7.35:1 | 5.40:1 |
| `ok` | `paper` | 4.5:1 | 5.92:1 | 9.53:1 |
| `ok` | `raised` | 4.5:1 | 5.42:1 | 8.84:1 |
| `bad` | `paper` | 4.5:1 | 6.63:1 | 7.85:1 |
| `bad` | `raised` | 4.5:1 | 6.07:1 | 7.28:1 |
| `line-strong` | `paper` | 3:1 | 5.10:1 | 5.42:1 |
| `line-strong` | `raised` | 3:1 | 4.66:1 | 5.03:1 |
| `line-strong` | `card` | 3:1 | 5.60:1 | 4.40:1 |
<!-- /tokens:contrast -->

## Palette

Roles name these steps. Most come from the brand; the rest are steps the products already used.

<!-- tokens:palette -->
| Step | Hex | From |
| --- | --- | --- |
| black | `#0B0A0A` | brand: Black |
| ink | `#161414` | brand: Ink, the needle and the name |
| coal | `#232120` | brand: Coal |
| graphite | `#312E2C` | brand: Graphite |
| slate | `#45413F` | brand: Slate |
| pencil | `#6B6764` | brand: Pencil |
| stone | `#8A8582` | website: strong rule on dark |
| fog | `#A8A3A0` | brand: Fog |
| hair | `#D6D2CE` | website and Mordant: hairline on paper |
| mist | `#E2DFDB` | Mordant: selected ground |
| chalk | `#ECEAE7` | website and Mordant: one step off paper |
| paper | `#F5F4F2` | brand: Paper |
| white | `#FFFFFF` | website: card on paper |
| moss | `#2A6A3C` | Mordant: ok on light |
| moss-light | `#7CC48A` | Mordant: ok on dark |
| rust | `#A12A2A` | Mordant: bad on light |
| rust-light | `#E58A8A` | Mordant: bad on dark |
<!-- /tokens:palette -->

## Hues a product adds

A product may add hues that mean one thing in it, such as Mordant's five dyes for the families of memory. They live in the product's own tokens, follow [products](products.md), and never touch the logo.

## Agent lights

Each [agent](../components/agent.md) takes one light. It colours the agent's core and the glow around it, and nothing else on the screen. Two agents a person works with at once never share a light.

<!-- tokens:agent -->
| Light | Face | Body and glow | Eyes |
| --- | --- | --- | --- |
| `ember` | `#FFE2B8` | `#FF9A7A` | `#D9487A` |
| `tide` | `#D2FAEC` | `#55C9B8` | `#2468A8` |
| `iris` | `#ECE4FF` | `#9E86FF` | `#4B3CC4` |
| `sun` | `#FFF3C4` | `#F2C14E` | `#A8601A` |
| `fern` | `#E4F7CC` | `#8CCB62` | `#2F6E2A` |
| `rose` | `#FFE0EC` | `#F28BB4` | `#A8336A` |
<!-- /tokens:agent -->

- A light is never the only sign of who or what. The agent's name and its state word sit beside it.
- Never use a light for text, a button, a link or a state.
