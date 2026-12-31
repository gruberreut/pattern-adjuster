# Web app — Conventions

What the tools don't check. Names in code are in the root's `guidelines/NAMING.md`.

- **Tests** are next to the file they test, named `<file>.test.ts`.
- **A file has the name of its main export:** components in `<PascalCase>.svelte`, everything else in `<camelCase>.ts`.
- **Tests of components** find elements as a user would, by role or label.
- **Tests of calculations** use round numbers whose result can be checked by hand.
