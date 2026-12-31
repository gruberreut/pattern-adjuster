## 3. Calculate the shoulder adjustment, with its checks (`shoulder-calculation`)

The core of the app: a new shoulder width moves the shoulder points and reshapes both armholes.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md) and [`lld.md`](../../documentation/techDesign/mvp/lld.md)

**Blocked by:** § 2
It works on the pieces and the block.

- [ ] A function in `apps/web/src/pattern/` that takes the block and a shoulder width, and returns the adjusted pieces without changing the block
- [ ] The checks that the HLD lists, with the tolerances from the LLD
- [ ] Tests for a wider, a narrower and an unchanged shoulder, and for a width that's out of range

**Verified by:** the tests pass, and the original width gives the original pieces.
