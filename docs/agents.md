# Using Loom as an agent

Loom is written so a coding agent can follow it without a person in the loop. If you are an agent building a Textor surface, do this.

## Before you change a screen

1. Read [principles](principles.md) and [rules](rules.md). They are short.
2. Find the part you need in `components/`. Each page has the same sections: Use it for, Don't use it for, Anatomy, Rules, Web, iOS, Android, Accessibility.
3. If the part is not there, check the product's own design guide (Mordant's is `docs/design.md`). If it is not there either, stop and propose it: see below.

## While you build

- Use roles from `dist/tokens.css`: `var(--ink)`, never `#0B0A0A`. Use `--space-*`, never a number.
- Use the class names and markup from the component's Web example as they are.
- Write words by [words](words.md). Name actions by what they do.
- On iOS and Android, use the platform's control and Loom's colour assets. Do not rebuild a web control.

## Before you finish

- Run the product's tests. They check its copy of Loom.
- Check the page by keyboard and at 320 px wide.
- In the pull request, say which Loom components you used and any rule you could not follow, with the reason.

## Proposing a change to Loom

- Open an issue in `TextorHQ/loom` with the product, the screen, and why no part fits.
- A new component is a pull request that adds `components/<name>.md` with every section, `css/components/<name>.css`, and the import in `css/loom.css`. `npm test` fails until all three exist.
- A change to what a rule or value means needs a maintainer's approval in the pull request.
