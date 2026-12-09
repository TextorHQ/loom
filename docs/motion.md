# Motion

Almost nothing moves.

<!-- tokens:motion -->
| Token | Value |
| --- | --- |
| `--dur-micro` | 120 ms |
| `--dur-short` | 200 ms |
| `--ease` | `cubic-bezier(0.16, 1, 0.3, 1)` |
<!-- /tokens:motion -->

- Presses and hovers change colour over `--dur-short` on `--ease`.
- A product may add one short motion that means something, such as Mordant's stitch taking its dye when a memory is kept. Name it in the product's rules.
- All other motion and transitions are the platform's.
- With reduced motion, nothing moves. `css/base.css` sets every transition and animation to near zero.
- Never move text a person is reading. Never autoplay.
