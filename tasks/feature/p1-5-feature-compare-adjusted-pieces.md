## 5. Update the pieces when the width changes, and compare them (`compare-adjusted-pieces`)

Changing the number and seeing the armholes follow is the point of the MVP.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md)

**Blocked by:** § 3, § 4
It connects the calculation to the drawing and the field.

- [ ] Changing the field updates the adjusted pieces
- [ ] The original and adjusted pieces can be compared as the HLD decides, with the changes highlighted
- [ ] A width that's out of range, or a result that fails a check, is explained to the user

**Verified by:** in the running app, a wider, a narrower and an invalid width each show the right result.
