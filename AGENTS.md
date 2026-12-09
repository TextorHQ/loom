# Contributing to this repo

Loom is the design system Textor and its projects share. People, agents and outside contributors read it, so keep it easy to quote.

- `tokens/tokens.json` is the only place a value lives. Colour roles name a palette step, never a hex. After a change, run `npm run build` and commit what it writes.
- `npm test` must pass. It checks contrast floors in both themes, stale generated files, undefined custom properties, and that every component page is complete.
- Each component is three files: `components/<name>.md`, `css/components/<name>.css`, and its import in `css/loom.css`. Pages keep the same sections in the same order.
- Never set a hex, a px value outside the scale, or an inline style in `css/` or in an example. Use the roles and steps.
- Do not edit `dist/` or the tables between `<!-- tokens:… -->` markers by hand. `scripts/build.mjs` writes them.
- Keep heading text stable. Products link to anchors.
- Write by `docs/words.md`: short words, active voice, no stale figures of speech, no jargon, sentence case, no exclamation marks.
- Changes to what a rule, principle or value means need a maintainer's approval in the pull request. Fixes to wording, links and typos do not.
- Pin exact versions everywhere: npm with `--save-exact`, GitHub Actions by commit SHA with the tag in a comment.
- Commits use lowercase Conventional Commits (`feat:`, `fix:`, `docs:`). `CHANGELOG.md` is built from them. A change that renames a class, a token or a heading is breaking: mark it `!`.
- When a change adds, removes or rewires a part, update `architecture/` in the same pull request. `.claude/skills/architecture/SKILL.md` says how.
