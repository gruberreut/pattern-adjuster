## 4. Show the original pieces and the shoulder width field (`show-pieces`)

The first thing a user sees: the front and back of the block, and its current shoulder width.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md) and [`lld.md`](../../documentation/techDesign/mvp/lld.md)

**Blocked by:** § 2, § 3, § 23
It draws the pieces of the block, the field shows the accepted range that the calculation gives, and its components are approved in Storybook.

- [ ] The user has approved `NumberField`, `MeasurementField` and `PieceComparison` in Storybook, each before the next was started
- [ ] The page in `apps/web/src/` draws the front and back pieces at the same scale, and has the heading that `App.svelte` has now
- [ ] A labelled field shows the block's full shoulder width, in centimeters
- [ ] `apps/web/package.json` has `@testing-library/user-event`, for the tests of the field
- [ ] The page says that the pieces have no seam allowance

**Verified by:** the pieces and the width are shown correctly in the running app, in desktop windows of different widths.
