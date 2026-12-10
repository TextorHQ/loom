# Principles

Loom is how Textor and its projects look, read and behave. These principles come before any rule. When a rule does not cover a case, decide by them. They follow from [Textor's values](https://github.com/TextorHQ/values/blob/main/VALUES.md).

## 1. Text is the design

Every word a person reads is chosen, placed and sized with the same care as a shape. Decide what a screen says, how much, and in what order, before deciding how it looks. Most screens are text on paper, and that is enough.

## 2. Show what is true

A screen never hides what a product does with a person's data, and never makes a thing look surer than it is. A replaced memory stays on screen, struck through. A model that reads a ramble is named beside the field. This is the value [Memory belongs to the people it describes](https://github.com/TextorHQ/values/blob/main/VALUES.md#3-memory-belongs-to-the-people-it-describes), drawn.

## 3. Meaning is never colour alone

A state is a word. Colour, line style and weight repeat the word; they never replace it. A link has an underline. A current place has weight and a line. A person who sees no colour reads the same screen.

## 4. Flat, lit only by agents

Surfaces are flat and monochrome. A level up is one grey step: paper, raised, card, card raised. No shadows, no gradients, no blur, no glass on a surface. Corners are soft.

The only light on a screen comes from an [agent](../components/agent.md): a mind held in a hard glass shell, its core glowing inside and its light shining through the glass onto the page. That light says someone is here and at work. It never carries meaning on its own. Other hues appear only where a product gives them a meaning, such as Mordant's dyes.

## 5. Ours where it matters, theirs everywhere else

Some things are the same on every platform: the palette, the type for content, the needle, the stitch, the words. Everything else belongs to the platform, and we use it as it comes. Do not rebuild a native control to match the web. See [platforms](platforms.md).

## 6. More can be less

A part goes on a screen only if the screen says more with it than without it. It does not go in because a stock list has one at hand. When in doubt, leave it out.

## 7. Everyone can use it

Every text pair meets WCAG 4.5:1, body text 7:1. Every target is 44 px or more. Every screen works by keyboard and screen reader, at 200% text size, with reduced motion. These are floors the tests check, not goals. See [accessibility](accessibility.md).

## 8. Built in the open, checked by machines

Loom is public. Any person or agent may read it, use it and propose a change. Every value lives once, in `tokens/tokens.json`, and the tests fail when a copy drifts or a pair falls under its floor. A rule a machine can check is written as a test, not only as a sentence.
