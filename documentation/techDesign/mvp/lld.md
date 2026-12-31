# Shoulder width adjustment (MVP) — LLD

Tracked in: § 1, § 2, § 3, § 4, § 5, § 6, § 23

Status: approved

High-level design: [`hld.md`](hld.md).

## Context

This settles what the HLD left open: the block's measurements, how the armhole follows the shoulder point, the tolerances, the screen and the PDF. The numbers come from trials on Bella 4.11.0, made outside the repo.

Lengths are in millimeters unless they say otherwise. x grows from the center of the body outward, and y grows downward, as in SVG.

## The block

Bella is drafted for FreeSewing's adult women's size 36, with Bella's default options and no seam allowance. The size comes from the `@freesewing/models` package (4.11.0), which is also under the MIT license.

| Measurement | FreeSewing's size 36 |
|---|---|
| Shoulder width | 43.1 cm |
| Chest | 97.9 cm |
| High bust | 91.6 cm |
| Underbust | 82.6 cm |
| Waist | 78.8 cm |
| Neck | 36 cm |

FreeSewing's sizes aren't clothing sizes: by its chest, this one is between a European 40 and 42. The design works the same with any of its sizes from 32 to 42. Wherever the app or the docs name the block's size, they give its chest and waist instead of the number.

These are body measurements. Bella adds ease, the extra room in a garment, so the pieces have other widths. The shoulder width field therefore shows 43.1 cm, and accepts 41.1 to 45.1 cm.

The coordinates are copied once, rounded to 0.01 mm. The block's file names its source and holds FreeSewing's copyright and MIT license notice. The published app has to include the notice too. The file marks it as a legal comment (`/*! … */`), but Vite removes those by default, so `vite.config.ts` sets `build.rolldownOptions.output.comments.legal` to `true`. `check-all.sh` fails if the built files don't contain the notice.

## Data objects

All in `src/pattern/pattern.ts`, as plain data without classes. This is their permanent place: the calculations, the components and the export all use them from there. A type that describes one function's result, such as `ShoulderAdjustment`, is in that function's file.

```ts
type Point = { x: number; y: number };

type Line = { kind: "line"; start: Point; end: Point };
type Curve = {
  kind: "curve";
  start: Point;
  startHandle: Point;
  endHandle: Point;
  end: Point;
};

type Edge = { name: EdgeName; path: Line | Curve };
type Piece = {
  name: "front" | "back";
  cutting: "once_on_fold" | "twice";
  outline: Edge[];
};

type EdgeReference = { piece: Piece["name"]; edge: EdgeName };
type SewnPair = { name: string; first: EdgeReference[]; second: EdgeReference[] };

type Measurements = { shoulderWidth: number };

type Pattern = {
  measurements: Measurements;
  front: Piece;
  back: Piece;
  sewnPairs: SewnPair[];
};
```

- **An outline is closed:** each edge starts exactly where the one before it ends.
- **Edges have names,** so the calculation finds `shoulder` or `armholeUpper` by name, not by position. `EdgeName` is a union of the names below, so a typing mistake fails the type check.
- **A piece says how it's cut.** The front is cut once on the fold. The back is cut twice, because its center edge is curved and needs a seam.
- **A side of a sewn pair can be several edges.** The front's side seam is in two parts, above and below the bust dart.
- **The block and a version are both a `Pattern`,** as the HLD describes. A version has the new shoulder width in its measurements.

| Piece | Edges, in order |
|---|---|
| Front | `centerFront`, `hemInner`, `waistDartInner`, `waistDartOuter`, `hemOuter`, `sideBelowDart`, `bustDartLower`, `bustDartUpper`, `sideAboveDart`, `armholeLower`, `armholeUpper`, `shoulder`, `neckline` |
| Back | `centerBack`, `hemInner`, `waistDartInner`, `waistDartOuter`, `hemOuter`, `side`, `armholeLower`, `armholeUpper`, `shoulder`, `neckline` |

The sewn pairs are the shoulders, the side seams, the bust dart, the front waist dart and the back waist dart.

## Interfaces

```ts
function adjustShoulderWidth(
  basePattern: Pattern,
  shoulderWidth: number,
): ShoulderAdjustment;

function findAcceptedShoulderWidths(basePattern: Pattern): AcceptedRange;
function listChangedEdges(original: Piece, adjusted: Piece): EdgeName[];
function measureShoulderAndArmhole(piece: Piece): ShoulderAndArmholeLengths;
function findPieceBounds(piece: Piece): Bounds;
function findSameSizeBounds(pattern: Pattern): Record<Piece["name"], Bounds>;

type AcceptedRange = { smallest: number; largest: number };
type ShoulderAndArmholeLengths = { shoulder: number; armhole: number };
type Bounds = { left: number; top: number; width: number; height: number };

type ShoulderAdjustment =
  | { status: "adjusted"; version: Pattern }
  | { status: "out_of_range"; accepted: AcceptedRange }
  | { status: "checks_failed"; failedChecks: FailedCheck[] };

type FailedCheck =
  | { check: "shoulder_moved_as_intended"; piece: Piece["name"] }
  | { check: "sewn_edges_match"; pair: string }
  | { check: "armhole_is_smooth"; piece: Piece["name"] }
  | { check: "other_edges_unchanged"; piece: Piece["name"] };
```

`adjustShoulderWidth` never changes `basePattern`. A width that isn't a number is out of range. It always starts from the base pattern and never from an earlier version, so small errors can't add up.

The others give the screen and the export what they show, because components hold no calculations:

- `findAcceptedShoulderWidths`: the accepted range.
- `listChangedEdges`: the edges to highlight.
- `measureShoulderAndArmhole`: the two lengths that change. An armhole's length is that of its two curves together.
- `findPieceBounds`: the smallest rectangle around a piece, for dividing it over pages.
- `findSameSizeBounds`: a rectangle around each piece, both as large as the larger piece needs, for drawing them at the same scale.

### The calculation

For each piece, with `outwardShift` = (new width − the base pattern's width) / 2:

1. **Shoulder point:** x moves by `outwardShift`, and y changes so that the point stays on the shoulder's line. The upper armhole curve's handle at this end moves by the same x and y. On Bella, it's in the same place as the shoulder point.
2. **Middle point of the armhole:** x moves by 0.925 × `outwardShift`, and y stays. Its two handles, one on each curve, move by the same amount, so the curves still join without a kink.
3. **Underarm point and its handle:** they stay.

The factor 0.925 is Bella's own rule: it places the middle point at 92.5% of the shoulder point's distance from the center. In 1 cm steps, from −6 to +6 cm, both armholes stayed smooth from −6 to +3 cm, so the accepted 2 cm has a margin on each side. FreeSewing's sizes 32 to 42 also stayed smooth over the whole accepted range. The alternatives that were tried:

| Middle point moves by | Smooth, in 1 cm steps | Angle where the front and back armholes meet, from −2 to +2 cm (173° on the block) |
|---|---|---|
| 0 | −1 to +6 cm | 197° to 149°, a clear corner |
| 0.5 × the shift | −2 to +6 cm | 185° to 160° |
| **0.925 × the shift** | −6 to +3 cm | 176° to 169° |
| 1 × the shift | −6 to +3 cm | 174° to 171° |

What follows from this:

- **The armhole gets shorter when the shoulders get wider,** because the middle point moves outward, nearer to the underarm. For +2 cm, it's 7.9 mm shorter on the front and 6.4 mm on the back. An early note expected it to grow. The sleeve has to follow it (§ 8).
- **It isn't the same as drafting Bella again.** For a change of 2 cm, Bella also moves the underarm point, by up to 6 mm. The two armholes differ by up to 5.7 mm, because the HLD keeps the underarm point in place.

### The checks and their tolerances

| Check | Passes when |
|---|---|
| `shoulder_moved_as_intended` | the shoulder point's x moved by `outwardShift`, within 0.01 mm |
| `sewn_edges_match` | the difference in length between the two sides of each pair is the base pattern's, within 0.5 mm |
| `armhole_is_smooth` | both armhole curves bend only in the direction they bend on the base pattern, and they meet at the middle point within 1° of a straight line |
| `other_edges_unchanged` | every edge except the shoulder and the armhole is identical to the base pattern's |

The front and back shoulders have different slopes, so they don't get longer by exactly the same amount. For 2 cm, their difference changes by 0.25 mm, which is why the tolerance is 0.5 mm.

A curve's length is measured by dividing it into 1000 straight parts.

## User interface

One page for desktop windows, from about 900 pixels wide:

- **Controls:** the shoulder width field, with its unit, its accepted range and an explanation of how to measure; a choice of full or quarter size; and the export button.
- **Drawing:** the front and the back next to each other, at the same scale. The adjusted piece is solid and the original is dashed. The shoulder and the armhole are in color once the width differs from the block's.
- **Numbers:** for each piece, the length of the shoulder seam and of the armhole, before and after, in centimeters with one decimal.
- **A note:** "No seam allowance included".

| Field | Message | Pieces shown | Export |
|---|---|---|---|
| The block's width | None | The original | On |
| Another accepted width | None | The adjusted ones over the original | On |
| Out of range, or empty | "This block can be adjusted from 41.1 to 45.1 cm." | The last valid ones | Off |
| A check failed | "The pieces can't be adjusted reliably to this measurement." | The last valid ones | Off |

The export button is also off while a PDF is being made. If that fails, for example because the library can't be loaded, a message next to the button says "The PDF couldn't be created. Try again.", and the button is on again.

The message is linked to the field and announced by screen readers. The changed edges differ from the others in thickness as well as color.

### Components

They follow `apps/web/guidelines/COMPONENTS.md`. Each one has a folder of its own, in `src/components/` if it's generic and in `src/features/shoulder-adjustment/` if not. `App.svelte` only shows the page, so its heading moves to the page and its styles use the design tokens.

| Component | What it does | Props |
|---|---|---|
| `NumberField` (generic) | A labelled field with a unit, an explanation and a message | `label`, `unit`, `enteredText`, `explanation`, `problemMessage`, `onTextChange` |
| `MeasurementField` | A `NumberField` for any body measurement: adds the unit, the accepted range, and the message about what's wrong | `label`, `howToMeasure`, `enteredCentimeters`, `acceptedRange`, `problem`, `onMeasurementChange` |
| `PieceComparison` | Draws one piece over its original, as SVG | `original`, `adjusted`, `changedEdges`, `visibleArea` |
| `AdjustedLengths` | The numbers of one piece, before and after | `pieceName`, `lengthsBefore`, `lengthsAfter` |
| `ExportControls` | The choice of size, the button and its message | `size`, `exportStatus`, `onSizeChange`, `onExport` |
| `ShoulderAdjustmentPage` | Holds the state, calls the calculation and the export, and shows the heading, the note and the other components | None |

- **`enteredCentimeters` is the text as it was typed,** so that an empty or unfinished number stays in the field. `onMeasurementChange` gives the new text.
- **`MeasurementField` isn't tied to the shoulder.** The page gives it the shoulder's label, explanation and range, so a later measurement needs no new field. It gets the range's two ends, not how far the measurement may change: the calculation decides the range (decision 0019), which doesn't have to be the same in both directions.
- **`problem`** is `"out_of_range"`, `"checks_failed"` or nothing.
- **`exportStatus`** is `"available"`, `"unavailable"`, `"creating"` or `"failed"`. While it's `"creating"`, the button says "Creating the PDF…".
- **`visibleArea`** is the part of the piece's coordinates that the drawing shows. The front's and the back's have the same size, so both pieces are drawn at the same scale. They come from the block, so the drawing doesn't jump when the width changes.

Two functions are next to the components, in the feature's folder. `formatCentimeters.ts` turns millimeters into the text that people see. `parseCentimeters.ts` turns what's typed into millimeters, and accepts a decimal point or a comma.

### State

The page holds four things: `enteredCentimeters`, the last valid version, the chosen size, and whether a PDF is being made or has failed. The rest is derived from them.

How this uses Svelte:

- **`$state` for what the user changes.** Svelte updates the page wherever a `$state` value is used, so nothing has to redraw it by hand. The entered text is one.
- **`$derived` for what follows from the state.** The result of `adjustShoulderWidth` is derived from the entered text, and `problem` and `exportStatus` from that result. Each is recalculated when its source changes, so it can't become outdated.
- **An event handler keeps the last valid version.** It stores the new text, reads the derived result, which is already up to date, and stores its version if there is one. This can't be derived, because it depends on what was entered before. It isn't done in `$effect`, which is meant for reaching outside Svelte.
- **`$state.raw` for that version.** Plain `$state` tracks every point of the pieces separately. A version is always replaced as a whole, so tracking the whole is enough.
- **`$props` for what a component gets from its parent.** The pieces are drawn as ordinary SVG elements in the component's markup, so no drawing library is needed.

### Design tokens

They're in `src/styles/tokens.css`, which the app and Storybook both load. The first roles, whose values the user approves with the first component that shows them:

- **Colors:** the background, the text, a piece's fill, its outline, the original's outline, a changed edge, a problem, and the keyboard focus
- **Sizes:** the text sizes, the spacing, the height of a control, and the thickness of a normal and of a changed edge

## The PDF

The export is in `src/export/`. `layOutPages.ts` calculates what goes on which page, as a plain function, and `createPatternPdf.ts` draws it with the library. It gets the version, the chosen size, and the shoulder width as finished text, such as `42.5`, so it doesn't depend on the feature's code.

- **Full size:** A4 portrait pages with a 10 mm margin, which leaves 190 × 277 mm for the drawing. Neighboring pages repeat a strip of 10 mm, to tape them together. Each piece takes 2 × 2 pages, so 8 in total.
- **Quarter size:** lengths are divided by 4, and both pieces fit on one A4 page.
- **On every page:** the piece's name, the row and column, the shoulder width, "No seam allowance included", lines that show where the next page joins, and a test line. At full size the test line is 10 cm. At quarter size it's 2.5 cm, and labelled as 10 cm on the pattern.
- **On each piece:** its grain line, which is parallel to the center front or back, and how to cut it.
- **Print setting:** the page says to print at 100%, not "fit to page".
- **File name:** `bodice-shoulder-42.5cm.pdf`, with `-quarter-size` added for that size.

**Library: jsPDF (4.2.1, MIT).** It's made for the browser, was updated this year, and works in millimeters. In a trial, a 100 mm line came out as 283.46 PDF points, which is exactly 100 mm, and it draws cubic Béziers and cuts off a drawing at the margin. It's loaded only when someone exports, so it doesn't slow down opening the page.

- **pdf-lib** (MIT) has had no release since 2022.
- **PDFKit** (MIT) is maintained, but it's made for Node first and needs extra setup in a browser.
- **The browser's own print dialog** needs no library, but the browser may scale the pages, and full size has to be exact.

## Rollout

One PR per task section, in this order. Each one updates `apps/web/ARCHITECTURE.md`.

| Task | Builds |
|---|---|
| § 2 | The types, the block, and `findPieceBounds` and `findSameSizeBounds` |
| § 3 | The other calculations and the checks |
| § 23 | Storybook and the design tokens, and `App.svelte` uses them |
| § 4 | `NumberField`, `MeasurementField`, `PieceComparison`, and the page with the original pieces |
| § 5 | `AdjustedLengths`, and the page follows the entered width |
| § 6 | `ExportControls` and the PDF |

The components are built one at a time, in the table's order, and the user approves each one in Storybook before the next is started. `PieceComparison` is built complete in § 4, with stories of adjusted pieces, so it's approved once. Until § 5, the page gives it the original piece as the adjusted one.

## Verified by

- **The block:** tests that both outlines are closed, that the side seams and darts match within 0.05 mm, and that the back shoulder is 4.6 mm longer than the front one, as on Bella.
- **The calculation:** tests at 41.1, 43.1 and 45.1 cm, just outside the range, and for a value that isn't a number. At 43.1 cm the result equals the block. For steps of 1 mm over the whole range, every check passes.
- **The checks:** a test for each one, with a pattern that's damaged so that this check fails. For `armhole_is_smooth`, one is a kink, one is a curve that bends both ways, and one is two curves that join smoothly but bend in opposite directions.
- **The components:** stories, which are also tested for accessibility, and looked at in a wide window and in one of 900 pixels:
  - `NumberField`: filled, empty, with a message, and with long texts
  - `MeasurementField`: valid, and each `problem`
  - `PieceComparison`: the front and the back, each unchanged, wider and narrower
  - `AdjustedLengths`: unchanged and changed
  - `ExportControls`: each `exportStatus`, and each size
- **The page:** component tests for each row of the table of field states and for a failed export, and a look at the running app in windows of different widths.
- **The typed width:** tests of `parseCentimeters` with a point, a comma, nothing and text.
- **The export:** tests that the pages cover each piece completely, and that a 100 mm line has the right length in the PDF. By hand: print one full-size page and measure its test line, and tape one piece together.
