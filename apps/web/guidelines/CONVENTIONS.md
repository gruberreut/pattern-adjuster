# Web app — Conventions

What the tools don't check. Names in code are in the root's `guidelines/NAMING.md`.

- **Tests** are next to the file they test, named `<file>.test.ts`.
- **A file has the name of its main export:** components in `<PascalCase>.svelte`, everything else in `<camelCase>.ts`.
- **Each piece of logic is in the layer that owns it.** What's true however it's shown, such as an accepted range or which edges changed, is in `src/pattern/`, without colors, labels or layout. What's only for display, such as formatting a length, is in the component that uses it, or in a file next to the components when several do. When it could be either, ask whether it would still be true on another display. If so, it's in `src/pattern/`.
- **What goes in or out of the app,** such as a file to download, is converted at the edge, in the export code. It decides nothing about the pattern itself.
- **A type that several layers use** is declared once, in `src/pattern/`. A component's own types stay with the component. Nothing is re-exported, which ESLint checks.
- **Code that only some users need,** such as a large library, is loaded when it's used, with a loading state. The same goes for a page, once there are several. Small components and icons aren't split off.
- **Tests of components** find elements as a user would, by role or label, and act through `userEvent`, not `fireEvent`. Test IDs and class names are a last resort.
- **A test checks what the code does for its caller,** not how it works inside.
- **Tests of calculations** use round numbers whose result can be checked by hand.
