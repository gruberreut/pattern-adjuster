## 5. Update the pieces when the width changes, and compare them (`compare-adjusted-pieces`)

Changing the number and seeing the armholes follow is the point of the MVP.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md) and [`lld.md`](../../documentation/techDesign/mvp/lld.md)

**Blocked by:** § 3, § 4
It connects the calculation to the drawing and the field.

- [ ] The user has approved `AdjustedLengths` in Storybook
- [ ] Changing the field updates the adjusted pieces
- [ ] The adjusted pieces are drawn over the original ones, with the changed edges highlighted and the changed measurements as numbers
- [ ] A width that's out of range, or a result that fails a check, is explained to the user, and the last valid pieces stay on screen

**Verified by:** in the running app, a wider, a narrower and an invalid width each show the right result.
