# Contributing to Taraxacum

Thank you for your interest in contributing to Taraxacum!

## Development Setup

**Prerequisites:** Node.js >=20, pnpm >=9

```bash
# Clone the repository
git clone https://github.com/zixiao-labs/taraxacum.git
cd taraxacum

# Install all workspace dependencies
pnpm install
```

## Common Commands

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Type-check all packages
pnpm typecheck

# Lint all packages
pnpm lint
pnpm lint:fix

# Format all files
pnpm format
pnpm format:check

# Build all packages (in dependency order)
pnpm build

# Clean build artifacts
pnpm clean
```

## Repository Structure

```
packages/
├── core/        @taraxacum-webinfra/core      — Vue 3.6+ runtime, Vapor Mode, Alien Signals
├── router/      @taraxacum-webinfra/router    — File-system routing
├── store/       @taraxacum-webinfra/store     — Reactive state management
├── server/      @taraxacum-webinfra/server    — SSR/SSG, API routes (Nitro)
├── build/       @taraxacum-webinfra/build     — Vite 6 + Rolldown build toolchain
└── taraxacum/   taraxacum            — Top-level integration package
```

Package dependency order: `core` ← `router`, `store` ← `server` ← `build` ← `taraxacum`

## Branch Naming

| Type    | Pattern               | Example                   |
| ------- | --------------------- | ------------------------- |
| Feature | `feat/<description>`  | `feat/file-system-router` |
| Bug fix | `fix/<description>`   | `fix/hydration-mismatch`  |
| Docs    | `docs/<description>`  | `docs/router-api`         |
| Chore   | `chore/<description>` | `chore/update-deps`       |

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short summary>

[optional body]
```

**Types:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `ci`

**Scopes:** `core`, `router`, `store`, `server`, `build`, `taraxacum`, `infra`

**Examples:**

```
feat(router): add file-system route scanning
fix(core): correct plugin install order
docs(store): add defineStore usage examples
chore(infra): update pnpm to 9.15
```

## Pull Request Process

1. Fork the repository and create your branch from `main`
2. Ensure `pnpm lint`, `pnpm typecheck`, and `pnpm test` all pass
3. Update documentation if you change public APIs
4. Open a PR with a clear description of the change and why it's needed

## Implementation Phases

Taraxacum is being built in phases. See [`ROADMAP.md`](./ROADMAP.md) for the full plan. When implementing a phase, stubs in `src/index.ts` will throw `"not yet implemented"` errors — replace them with real implementations as each phase progresses.
