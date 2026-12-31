## 23. Set up Storybook (`set-up-storybook`)

The user approves each component in Storybook before the next one is built (`apps/web/guidelines/COMPONENTS.md` § Stories and approval), so it has to be there before the first component. Decision record 0020 has the reasons.

Design: [`documentation/techDesign/mvp/lld.md`](../../documentation/techDesign/mvp/lld.md)

Storybook 10 is the mature choice: 11 came out in December 2026. In a trial on 2026-12-31, 10.6.11 built and ran story tests with Svelte 5 and Vite 8. Its Vitest browser addon isn't needed, since story tests can run in jsdom.

- [ ] `apps/web/package.json` has Storybook with its Svelte and Vite framework package and its accessibility addon, and a script that starts it with its usage reports turned off
- [ ] `apps/web/src/styles/` has the design tokens that the LLD lists, in the three layers of `apps/web/guidelines/COMPONENTS.md`, and `App.svelte` uses them instead of raw values
- [ ] The app and the stories both load them
- [ ] `apps/web/check-fast.sh` covers the formatting, linting and types of stories and of Storybook's configuration
- [ ] A test in `apps/web/check-all.sh` renders every story, and fails when one crashes, has an accessibility problem that jsdom can detect, or when a presentational component has no story
- [ ] Each of these checks was shown to fail with a deliberate mistake, which was then removed
- [ ] The commands in `apps/web/AGENTS.md` and the structure in `apps/web/ARCHITECTURE.md` include it

**Verified by:** Storybook shows an example component, and `apps/web/check-all.sh` passes.
