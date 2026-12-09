# Contributing

Thank you for helping. Loom is public so that anyone can use it and improve it.

## Ways to help

- **Report a problem.** Open an issue with the page or component, what you expected, and what you saw. Screenshots in light and dark help.
- **Propose a component.** Open an issue first with where it would be used and why no part fits. A part moves into Loom when a second product needs it.
- **Fix wording, links or typos.** Open a pull request. No issue needed.

## Making a change

1. Fork, then branch from `main`.
2. Make the change. Values go in `tokens/tokens.json`; styles in `css/`; docs in `docs/` and `components/`.
3. Run `npm run build` and `npm test`. Commit the files the build writes.
4. Check the docs site: `cd site && npm ci && npm run dev`. Look at your change in light and dark, by keyboard, and at 320 px wide.
5. Open a pull request. Say what changed and why, and link the issue.

## What needs a maintainer

A change to what a principle, rule or token means needs a maintainer's approval in the pull request. So does any rename of a class, token or heading, because products depend on them.

## Style

Follow [AGENTS.md](AGENTS.md) and [docs/words.md](docs/words.md). Commits are lowercase Conventional Commits.

## Sign-off

Loom takes contributions under the [Developer Certificate of Origin](https://developercertificate.org), not a contributor licence agreement. Sign off each commit with `git commit -s` to say you wrote it, or have the right to submit it, under the [Apache License 2.0](LICENSE). The sign-off email must match the commit's author. If an AI agent wrote the commit, you sign it off, because you answer for it.

The `dco` check fails a pull request that has a commit without a sign-off. Fix it with `git rebase --signoff origin/main`, then push with `--force-with-lease`.

## Conduct

Be kind and specific. Critique work, not people.
