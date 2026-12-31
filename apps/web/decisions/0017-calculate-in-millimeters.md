# 0017. Calculate in millimeters

Status: Accepted

Date: 2026-12-31

Enforced by: nothing

**Summary:** Patterns, measurements and calculations use millimeters, and only the display and the export convert them.

## Context

People measure in centimeters or inches, and a PDF has its own unit. Without one unit inside, a conversion could be missed or done twice, and a wrong size only shows after cutting.

## Decision

- Every length in `src/pattern/` is in millimeters.
- What the user types is converted when it's read, and results are converted when they're shown or exported.

## Consequences

- Another unit, such as inches, changes only the field, the labels and the export.
- Bella, the first block, is already in millimeters, so its values are copied as they are.
- The type checker can't tell a length in millimeters from one in centimeters. A name says the unit wherever it isn't millimeters.

## Alternatives rejected

- **Centimeters inside:** it matches the first version's field, but the block would have to be converted.
- **The user's own unit inside:** every calculation would have to know which one it is.
