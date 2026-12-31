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
- `guidelines/COMPONENTS.md`: before creating a component, or changing its props, state or styles
- `decisions/`: why the stack and the structure were chosen

## Rules

- Calculations go in `src/pattern/`, as plain functions that never import display code or use the browser's features. Components call them, and hold no calculations themselves.
- Build one component at a time. Finish it with its stories, ask the user to look at it in Storybook, and start the next one only after they approve it (`guidelines/COMPONENTS.md` § Stories and approval).
- Approving a component isn't approving a commit: the root guide's approval rules still apply. One commit can hold several approved components.
- Components get props and give `on*` callbacks. Only a `…Page` or `…Container` component holds the app's state.
- Work is done only when `check-fast.sh` passes. Fix what a rule reports instead of turning the rule off. If the rule doesn't fit, ask the user.
- Use Svelte 5's runes (`$state`, `$derived`, `$props`), not the syntax of older versions (`export let`, `$:`).
- Write styles in components, where `svelte-check` checks them. Only the design tokens go in a separate CSS file, since no tool checks one.
- Add only free, open-source packages without a copyleft license, such as the GPL.
