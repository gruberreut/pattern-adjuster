## 6. Export the pieces to PDF at full and quarter size (`export-pdf`)

A pattern is only useful once it can be printed at its real size.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md) and [`lld.md`](../../documentation/techDesign/mvp/lld.md)

**Blocked by:** § 5
It exports the adjusted pieces, which the page has once it follows the entered width.

- [ ] The user has approved `ExportControls` in Storybook
- [ ] The adjusted pieces can be downloaded as a PDF, at full or quarter size
- [ ] Each page has a line of known length, to check the size after printing
- [ ] Each piece says that it has no seam allowance
- [ ] The export is off while the width is out of range or a check fails
- [ ] Pieces larger than the paper are handled as the LLD decides

**Verified by:** the line on a printed full-size page has the length it says.
