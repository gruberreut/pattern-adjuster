# Web app — Components

How to build a component. Read it before creating one or changing its props, state or styles. What applies to all code, such as which layer owns which logic, is in `CONVENTIONS.md`.

These rules hold from the first component. That the app is still small is never a reason to skip one.

## Two kinds

Decide which kind a component is before writing it, and never mix them. Use a presentational one unless it needs state that means nothing to its parent.

| | Presentational | Page or container |
|---|---|---|
| **Name** | Says what it shows, with no suffix | `Page` for a whole screen, `Container` for a part of one. Use few containers |
| **Gets** | Only props | Props, and its own state |
| **Gives** | `on*` callbacks | Callbacks, or calls to the calculations and the export |
| **State** | Only for its own display, such as open or closed | What the user entered or chose, the last valid result, and the progress of something it started |

`App.svelte` only shows the page.

## State

- State holds only what can't be calculated from other state or props. The rest is `$derived`.
- Never copy a prop into `$state`: it would stop following the parent.
- Change state in event handlers, not in `$effect`, which is for reaching outside Svelte.

## Props

- Their type is an interface named `<Component>Props`, above the code that reads them.
- A callback is named `on<Event>`: `onWidthChange`. A component never changes its props.
- A visual variant is a union of names with a default, such as `"solid" | "dashed"`, not a boolean. Each variant is a class.
- Pass the data a component shows, not a key to look it up.
- With more than about five props, check whether the component does more than one job. If it does, split it. If it doesn't, many props are fine.

## When to extract a component

Tell the user when a block is ready to become its own component. One of these is enough: it has its own set of props, the same pattern is in another component, or it hides its parent's structure.

## Folders

```
src/
  components/        generic, and knows nothing about patterns, such as a number field
  entities/          shows one of the app's own things, such as a pattern piece, in several features
  features/<name>/   used by one feature only
  pattern/           the calculations
  export/            creates the files that people download
  styles/            design tokens
```

- Features may use everything else. Entities may use components and the calculations. Components use neither entities nor features. ESLint checks this.
- A folder is created with its first file.
- Each component has a folder named after it, with its stories and tests.
- A feature's component that a second feature needs moves to the entities, or to the generic components if it knows nothing about patterns. Propose the move before writing the second use.

## Styles and design tokens

- **The main screen size is desktop** (decision 0016). Base styles are for it, and other sizes add to them. A design that decides on another main size gets a decision record, and its PR changes this line.
- No `style` attribute or `style:` directive, except for a value that's only known while the app runs.
- Colors, spacing, sizes and other values are tokens: CSS variables named for what they mean, not for how they look. Components never use a raw value.
- Tokens have three layers: raw values, roles that say what a value is for, such as `--color-changed-edge`, and each component's own, such as `--piece-comparison-changed-edge`. A component uses its own tokens, those point to roles, and only roles point to raw values.
- If the app gets a dark mode, only the roles change in it.
- A component never uses another component's tokens. When two need the same new value, make it a role.
- When building from a design mock, use the tokens the app already has. If the mock differs from them, tell the user instead of adding a value.

## Accessibility

- Every control has a name that screen readers announce, from a `<label>` where possible.
- Every control shows clearly when it has the keyboard focus.
- Color is never the only sign of a difference.
- Everything people click or tap is at least 44 by 44 pixels, or is inside something that is.
- Fix a problem while building the component, not later.

## Stories and approval

The user approves each component in Storybook before the next one is started.

- Each presentational component has a story file next to it. Pages and containers may go without.
- The first story uses the default props. Each other story changes only what it shows.
- Stories cover every state, with empty, long and error content too, and use shared sample data.
- Changing a control changes what's shown, and every callback appears in the actions panel.

Before asking for approval:

1. Use the Storybook that's running. If none is, start it in the background.
2. Look at each changed story in a wide window and in the narrowest one the design supports. Check that new parts match the existing ones. If you can't open a browser, say so.
3. Give the user a link to the stories, and say what to look at. Wait for a clear yes.

A change to an approved component needs a new look at the stories it affects. Stop a Storybook that you started once the branch is finished.
