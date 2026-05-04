# Contributing to @zkalpha/sdk

Thanks for your interest in contributing! This document covers what you need to know to land a change.

## Ways to contribute

- 🐛 [File a bug](https://github.com/zkalpha/sdk-ts/issues/new) with a minimal repro
- 💡 Suggest an API improvement (open an issue first for non-trivial proposals)
- 📖 Improve docs and examples
- 🔧 Submit a PR for an open issue

## Local development

Requires Node.js 20+ and pnpm 9+.

```bash
pnpm install
pnpm typecheck     # strict TypeScript
pnpm test          # vitest
pnpm build         # tsup → dist/
pnpm dev           # tsup --watch
```

All four commands must pass before a PR is mergeable. CI runs them on Node 20 and 22.

## Pull requests

- Branch from `main`. One logical change per PR.
- Include tests for any new behavior.
- Keep public types backward-compatible unless you're explicitly proposing a breaking change.
- Update [`CHANGELOG.md`](CHANGELOG.md) under `[Unreleased]`.
- Use [Conventional Commits](https://www.conventionalcommits.org/) for the PR title — it becomes the squash-merge commit message.

## API design principles

- **Types first.** New methods must come with stable, documented types before we lock in implementation details.
- **No silent failures.** Throw `ZkAlphaError` (or a subclass) for protocol errors; let unexpected runtime errors propagate.
- **Tree-shakeable.** Avoid side effects at module top-level; prefer factories over module state.

## Releasing

Maintainers only. Releases are git-tagged (`v0.x.y`), CI builds and publishes to npm via the `release` workflow.

## Security

Do **not** open public issues for security findings. See [`SECURITY.md`](SECURITY.md).

## Code of Conduct

By participating, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).
