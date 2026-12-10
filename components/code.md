---
title: Code
summary: Ids, keys, commands and code, in the reader's monospace.
group: Text
status: stable
used-by: website, mordant
---
# Code

Ids, keys, commands and code, in the reader's monospace.

## Use it for

- A name a person types or copies: a command, a key, a file, an id.
- A block of code or a command to run.

## Don't use it for

- Emphasis. Use weight 600.
- Product names. Mordant is a name, not code.

## Anatomy

1. `ui-monospace` at 0.9 em.
2. Inline: a `raised` ground and `--corner`. A block takes `--surface`.
3. Block: `raised` ground, 16 px padding, scrolls sideways. `.code-panel` puts a block on an ink panel, for a front page.

## Rules

1. A command block holds only what a person types. Put output in its own block.
2. Never break a command across lines to fit. Let the block scroll.
3. Mark the language on the block for syntax colour where a tool adds it. Syntax colour stays in greys: Loom has no hues for code.

## Web

```html
<p>Set <code>MORDANT_TOKEN</code> before you start the server.</p>
<pre tabindex="0"><code>docker compose up -d</code></pre>
<pre class="code-panel" tabindex="0"><code>claude mcp add --transport http mordant http://localhost:8080/mcp</code></pre>
```

## iOS

`.font(.system(.body, design: .monospaced))`. Allow text selection on ids and keys.

## Android

`FontFamily.Monospace` with `bodyMedium`. Allow text selection on ids and keys.

## Accessibility

- Code blocks that scroll can be reached and scrolled by keyboard: browsers make a focusable `pre` scroll with arrow keys when it has `tabindex="0"`. Add it to long blocks.
