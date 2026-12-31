# 0019. Each measurement has its own range

Status: Accepted

Date: 2026-12-31

Enforced by: nothing

**Summary:** Every adjustable measurement has its own accepted range, and outside it the app neither calculates nor exports.

## Context

A larger change makes a less reliable pattern, and a wrong one costs the user fabric. How much is reliable depends on the measurement: a shoulder allows a small change, while a waist or a chest needs larger ones, spread over several seams and darts.

## Decision

- Each adjustment defines its own range, based on trials with the block.
- Outside it, the app says which values are possible, keeps showing the last valid pieces, and turns the export off.

## Consequences

- Every new adjustment needs a trial that shows its range.
- Someone whose measurement is outside the range can't use the block, and needs another size.

## Alternatives rejected

- **One limit for the whole app:** too small for a waist, or too large for a shoulder.
- **Showing the result with a warning:** someone could still cut fabric from it.
