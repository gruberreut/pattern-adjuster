## 6. Export the pieces to PDF at full and quarter size (`export-pdf`)

A pattern is only useful once it can be printed at its real size.

Design: [`documentation/techDesign/mvp/hld.md`](../../documentation/techDesign/mvp/hld.md)

**Blocked by:** § 3, § 4
It exports the calculated pieces, from the page.

- [ ] The adjusted pieces can be downloaded as a PDF, at full or quarter size
- [ ] Each page has a line of known length, to check the size after printing
- [ ] Pieces larger than the paper are handled as the LLD decides

**Verified by:** the line on a printed full-size page has the length it says.
