# Shoulder width adjustment (MVP) — HLD

Tracked in: § 1, § 2, § 3, § 4, § 5, § 6

Status: approved

## Context

PatternAdjuster changes a sewing pattern to fit a person's measurements, for people who sew with patterns as a hobby. Changing one measurement affects several pieces. When the shoulder gets wider, the armholes of the front and the back have to be reshaped too, or the pieces no longer fit each other.

The MVP is the smallest version that shows this working: one built-in bodice block, one measurement, and pieces that can be printed. Today the app only shows its name.

## Decisions

### The block is geometry, not an image

The block is held as points and curves (cubic Béziers), so an adjustment is a calculation. Images would first have to be recognized, which is a much harder problem and not needed for a fixed block.

### The block is FreeSewing's Bella, built into the app

The MVP has one bodice block with a front and a back piece. Loading a user's own pattern can wait.

The block is [Bella](https://freesewing.eu/docs/designs/bella/), FreeSewing's womenswear bodice block, drafted once for one set of measurements and stored as fixed points and curves. FreeSewing doesn't become a dependency.

- **It may be published.** The `@freesewing/bella` package (4.11.0) and the [FreeSewing repo](https://codeberg.org/freesewing/freesewing) are under the MIT license, which allows it as long as its copyright and license notice is included. FreeSewing also [allows commercial use](https://freesewing.eu/docs/about/faq/commercial-use/). The remaining risk is small: Bella is based on a block used in the Italian fashion industry, so we rely on FreeSewing's right to release it.
- **It suits the calculation.** Its outlines are already lines and cubic Béziers. In a trial draft, the side seams and the edges of each dart had equal lengths.
- **Its darts are drawn, not adjusted.**

Rejected: a block of our own, whose fit we couldn't easily judge, and drafting books old enough to be in the public domain, which are made for the silhouettes of their time. How Bella fits a real body is checked with a sewn trial (§ 7).

### The shoulder width is the full width, split equally between the two sides

The field holds the distance from one shoulder point to the other, across the back. Going from 40 to 42 cm moves each shoulder point outward by 1 cm, on the front and the back.

Rejected: the length of one shoulder. It's harder to measure, and it depends on the neckline: on a pattern with a wider neckline, the same length would push the shoulder point too far out.

### The shoulder point moves, and the neck and underarm points stay

- The neck point is the anchor, so the shoulder line gets longer or shorter.
- The shoulder point, where the shoulder meets the armhole, slides along the shoulder line. The slope and the neckline stay as they are.
- Each armhole is two curves that meet at a middle point. Both are recalculated between the new shoulder point and the same underarm point, keeping their character. The LLD decides how far the middle point follows the shoulder point.
- The front and the back are both adjusted.

### The shoulder width changes by up to 2 cm

The shoulder width can change by up to 2 cm either way, which is 1 cm on each side. In a trial on Bella, larger changes could bend an armhole into an S shape, depending on how far its middle point moves. The LLD may widen the range if its calculation allows it, and so may the sewn trial (§ 7).

The limit belongs to the shoulder width, not to the app, and nothing is calculated or exported outside it: the web app's decision record 0019. Other measurements get their own range when they're designed (§ 14).

### A calculation takes a base pattern and measurements, and returns a version

Later, a pattern is either a base pattern, or a version made by applying a measurement set to one. The MVP's calculation already has this shape: the block is the base pattern, and the shoulder width is the only measurement. Saving or managing them isn't part of the MVP.

### Every adjustment is checked

The block says which edges are sewn together, because the lines alone can't show it. The app checks that:

- the shoulder width changed by the intended amount, within a tolerance
- each pair of edges that are sewn together still matches: the side seams, the edges of each dart, and the shoulders
- the armhole curves are smooth, without kinks or S shapes
- the other lines (bust, waist and necklines) are unchanged

Matching doesn't always mean equal. Bella's back shoulder is slightly longer than the front one, by about 5 mm, and is eased in while sewing. The check compares that difference with the original block's.

### The adjusted piece is drawn over the original

The front and the back are next to each other. On each, the adjusted piece is solid, the original is a thin dashed outline, and the changed edges are in color. The changed measurements are also shown as numbers, because 1 or 2 mm is hard to see. Rejected: the original and the adjusted pieces side by side, where a change of 1 cm is hard to spot.

### The screen is for desktop

The web app's decision record 0016 has the reasons. A view for phones, with one piece at a time, comes later (§ 19).

### Measurements are in centimeters

The field, the labels and the PDF use centimeters only, and inches come later (§ 20). The calculations use millimeters: the web app's decision record 0017.

### The pieces have no seam allowance

The outline is the sewing line, for the reasons in the web app's decision record 0018. The screen and every exported piece say that no seam allowance is included. Allowances come later (§ 21).

### Everything runs in the browser

There's no server, account or saved data. Reloading the page starts again from the original block. The reasons for the stack, and for keeping the calculations separate from the display, are in the web app's decision records 0014 and 0015.

## Flow

1. The user opens the page and sees the original front and back pieces, and a field with the shoulder width that the block was drafted for.
2. The user changes the width.
3. The app calculates the adjusted pieces and checks them.
4. It draws them over the original, with the changes highlighted, or says why the width can't be used.
5. The user exports the pieces to a PDF, at full size for printing or quarter size for testing.

## Reused, extended and new parts

All in the web app:

- **New calculations,** in `src/pattern/`: the pieces and the block, the shoulder adjustment, and its checks
- **New display:** the drawing of the pieces, the shoulder width field, the comparison and the export
- **Extended:** the page, which now shows only the app's name

## Out of scope

- The sleeve: § 8. Its cap has to match the new armhole, so until then the app can't adjust a sleeve that's sewn to these pieces.
- Measurement sets and pattern versions that can be saved and managed: § 9
- Hosting: § 10
- A Python backend: § 12
- Loading patterns from PDFs, photos or scans: § 13
- Other adjustments, darts and multiple sizes: § 14
- Blocks generated from measurements, and a 3D body model: § 15
- New designs: § 16
- Projecting onto fabric: § 17
- Size presets, such as small, medium and large: § 18
- A view for phones: § 19
- Inches: § 20
- Seam allowances: § 21
- A cutting layout: § 22
- Fitting the neck: § 14. The neckline stays as it is on the block, even for a person whose neck differs from it.

## Open questions

None.

## Verified by

- Changing the width moves each shoulder point by half the change, and the edges that are sewn together still match as they do on the block.
- Setting the width back to its original value gives the original pieces.
- The armholes stay smooth over the whole range of widths that the app accepts, and a width outside it can't be exported.
- A line of known length in a full-size PDF has that length when it's printed.
