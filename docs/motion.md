# Motion

Almost nothing moves. An [agent](../components/agent.md) is the exception: its mind moves inside the glass, so a person can see it is there and what it is doing.

<!-- tokens:motion -->
| Token | Value |
| --- | --- |
| `--dur-micro` | 120 ms |
| `--dur-short` | 200 ms |
| `--ease` | `cubic-bezier(0.16, 1, 0.3, 1)` |
<!-- /tokens:motion -->

- Presses and hovers change colour over `--dur-short` on `--ease`.
- A product may add one short motion that means something, such as Mordant's stitch taking its dye when a memory is kept. Name it in the product's rules.
- An agent's core drifts when it waits, settles toward the person when they type, bounces off the glass while it thinks, pulses while it answers, leaps once when it is done and sinks when it is stuck. Its glow never pulses outward. Draw it with `@textorhq/loom/agent`.
- An agent may travel across the screen to the thing it works on. It shrinks and stretches along its path and lands with a small bounce. Text never moves to make room.
- All other motion and transitions are the platform's.
- With reduced motion, nothing moves. `css/base.css` sets every transition and animation to near zero, and an agent's core holds still in a pose for its state.
- Never move text a person is reading. Never autoplay.
