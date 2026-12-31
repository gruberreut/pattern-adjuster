## 2. Define the pattern pieces and the built-in bodice block (`pattern-pieces-and-block`)

Everything else in the MVP works on the front and back pieces, so their types and the block's coordinates come first.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md)

**Blocked by:** § 1
The LLD decides the types and the block's source.

- [ ] Types for points, curves and pieces in `apps/web/src/pattern/`
- [ ] The front and back of the block, as points and curves, with their source named
- [ ] Tests that each outline is closed, and that the seams that are sewn together have matching lengths

**Verified by:** the tests pass, and the block's main measurements match its source.
