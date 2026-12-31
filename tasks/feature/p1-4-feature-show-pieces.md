## 4. Show the original pieces and the shoulder width field (`show-pieces`)

The first thing a user sees: the front and back of the block, and its current shoulder width.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md)

**Blocked by:** § 2
It draws the pieces of the block.

- [ ] The page in `apps/web/src/` draws the front and back pieces to scale
- [ ] A labelled field shows the block's shoulder width, with its unit

**Verified by:** the pieces and the width are shown correctly in the running app, on a wide and a narrow window.
