---
title: Agent
summary: A mind held in a hard glass shell. Its core glows and bounces inside, and its light shines through the glass. The only part of Loom that glows or moves.
group: Content
status: proposed
---
# Agent

A mind held in a hard glass shell. Its core glows and bounces inside, and its light shines through the glass. The only part of Loom that glows or moves.

## Use it for

- Showing who a person is talking to or working with, beside the agent's name.
- Showing what the agent is doing right now, beside its state word.
- An agent travelling to the thing it works on, such as a line of code or a cell.

## Don't use it for

- People. A person has their name or their own picture, never a glass shell.
- Decoration, loading spinners, or empty screens with no agent in them.
- A state on its own. The word carries the state; the figure only adds feeling.

## Anatomy

1. Shell: a flat circle of glass, a little tinted, with one hard edge and two flat glints at the top left.
2. Core: a flat disc about half the shell's width, in the agent's [light](../docs/color.md#agent-lights): `mid` for its body, `light` for its face, `deep` for its two eyes.
3. Light: one still glow in `mid` around the shell. Its centre follows the core, so the light seems to come from inside and shine through the glass. It never pulses outward.
4. Weight: the core falls, rests low in the glass, and bounces off the shell. Each hit jolts the shell, which springs back.
5. Beside it: the agent's name in `ink`, and its state word in `muted`.

## Rules

1. Always show the state word. The words are Here, Listening, Thinking, Answering, Done and Stuck.
2. One light per agent. Two agents a person works with at once never share one.
3. The figure moves only as [motion](../docs/motion.md) says: hops when waiting, small hops when listening, rattles round the glass when thinking, bounces with its words, leaps once when done, sinks when stuck.
4. Draw it with `agent()` from `@textorhq/loom/agent`. Do not redraw the shell or tune the bounce in a product.
5. The figure is never the only thing a person can click. The name is the link or the button.

## Web

```html
<div class="agent">
  <canvas class="agent-figure" data-light="ember" data-state="thinking" aria-hidden="true"></canvas>
  <p class="agent-who"><span class="agent-name">June</span><span class="agent-state">Thinking</span></p>
</div>
```

```js
import { agent, mountAll } from "@textorhq/loom/agent";
const june = agent(document.querySelector(".agent-figure"), { light: "ember", pace: 1 });
june.set("speaking");
// or bring every .agent-figure on the page to life:
mountAll();
```

## iOS

Draw it with `Canvas` in SwiftUI from the same parts and the same `step()` numbers: port `step()` and keep its constants. With Reduce Motion on, draw the still pose.

## Android

Draw it with `Canvas` in Compose from the same parts and the same `step()` numbers. With animations off, draw the still pose.

## Accessibility

- The figure is hidden from screen readers. The name and the state word say everything it shows.
- With reduced motion, the core rests still in a pose for its state, and the shell does not jolt.
- The light never carries meaning, so a person who sees no colour loses nothing.
