# Shoulder width adjustment (MVP) — HLD

Tracked in: § 1, § 2, § 3, § 4, § 5, § 6

Status: draft

## Context

PatternAdjuster changes a sewing pattern to fit a person's measurements, for people who sew with patterns as a hobby. Changing one measurement affects several pieces. When the shoulder gets wider, the armholes of the front and the back have to be reshaped too, or the pieces no longer fit each other.

The MVP is the smallest version that shows this working: one built-in bodice block, one measurement, and pieces that can be printed. Today the app only shows its name.

## Decisions

### The block is geometry, not an image

The block is held as points and curves (cubic Béziers), so an adjustment is a calculation. Images would first have to be recognized, which is a much harder problem and not needed for a fixed block.

### The block is built into the app

The MVP has one bodice block with a front and a back piece. Loading a user's own pattern can wait.

### The shoulder point moves, and the neck and underarm points stay

- The neck point is the anchor, so the shoulder line gets longer or shorter.
- The shoulder point, where the shoulder meets the armhole, moves outward or inward, with a small vertical adjustment.
- The armhole curve is recalculated from the new shoulder point to the same underarm point, keeping its character.
- The front and the back are both adjusted. The back armhole is usually deeper than the front one.

### A calculation takes a base pattern and measurements, and returns a version

Later, a pattern is either a base pattern, or a version made by applying a measurement set to one. The MVP's calculation already has this shape: the block is the base pattern, and the shoulder width is the only measurement. Saving or managing them isn't part of the MVP.

### Every adjustment is checked

The app checks that:

- the shoulder line changed by the intended amount, within a tolerance
- the front and back shoulders still match when they're sewn together
- the armhole curves are smooth, without kinks
- the other lines (bust, waist and necklines) are still sound

### Everything runs in the browser

There's no server, account or saved data. Reloading the page starts again from the original block. The reasons for the stack, and for keeping the calculations separate from the display, are in the web app's decision records 0014 and 0015.

## Flow

1. The user opens the page and sees the original front and back pieces, and a field with the current shoulder width.
2. The user changes the width.
3. The app calculates the adjusted pieces and checks them.
4. It shows them for comparison with the original, with the changes highlighted, or says what's wrong with the result.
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

## Open questions

- Are the pieces compared side by side or overlaid?
- Which block is used, and may it be published in a public repo? An early note named published blocks as free or in the public domain, which hasn't been verified.
- Does the shoulder width field hold the full width or one shoulder's length? The early notes weren't consistent about how a change is divided between the two sides.
- Centimeters, inches or both?
- How large a change is still reliable, and what does the app show beyond that?
- Do the pieces include seam allowances?

## Verified by

- Changing the width changes both shoulder lines by the intended amount, and the front and back still match.
- Setting the width back to its original value gives the original pieces.
- The armholes stay smooth over the whole range of widths that the app accepts.
- A line of known length in a full-size PDF has that length when it's printed.
