## 2. Define the pattern pieces and the built-in bodice block (`pattern-pieces-and-block`)

Everything else in the MVP works on the front and back pieces, so their types and the block's coordinates come first.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md) and [`lld.md`](../../documentation/techDesign/mvp/lld.md)

**Blocked by:** § 1
The LLD decides the types and the block's source.

- [ ] Types for points, curves and pieces in `apps/web/src/pattern/`
- [ ] The front and back of the block, as points and curves, with their source named and FreeSewing's MIT notice included
- [ ] The build keeps the MIT notice, which Vite removes by default, and `apps/web/check-all.sh` fails if it's missing from the built files
- [ ] The pairs of edges that are sewn together, stored with the block
- [ ] Tests that each outline is closed, and that each pair of edges matches as the HLD describes
- [ ] `apps/web/guidelines/CONVENTIONS.md` says that lengths in `src/pattern/` are in millimeters, and outlines are sewing lines

**Verified by:** the tests pass, and the block's main measurements match its source.
