# Web app — agent guide

The whole application for now: it calculates the adjusted pattern pieces, shows them and exports them, all in the browser. It has no server, stores nothing and connects to nothing.

## Commands

From the repository root:

```bash
npm ci                             # installs the packages
npm run dev --workspace apps/web   # runs the app; stop it with Ctrl+C
apps/web/check-fast.sh             # formatting, linting and types
apps/web/check-all.sh              # the same, then the tests and the build
npm run format                     # fixes the formatting
```

## Read before a change

- `ARCHITECTURE.md`: what's where, and how it works
- `guidelines/CONVENTIONS.md`: what the tools don't check
- `decisions/`: why the stack and the structure were chosen

## Rules

- Calculations go in `src/pattern/`, as plain functions that never import display code or use the browser's features. Components call them, and hold no calculations themselves.
- Use Svelte 5's runes (`$state`, `$derived`, `$props`), not the syntax of older versions (`export let`, `$:`).
- Write styles in components, where `svelte-check` checks them. No tool checks a separate CSS file.
- Add only free, open-source packages without a copyleft license, such as the GPL.
