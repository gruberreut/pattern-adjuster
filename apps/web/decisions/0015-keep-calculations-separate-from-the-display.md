# 0015. Keep calculations separate from the display

Status: Accepted

Date: 2026-12-31

Enforced by: `eslint.config.js` and `tsconfig.pattern.json`

**Summary:** Calculations live in `src/pattern/` and never depend on the display, so they can be tested alone and moved to a Python backend if they get complex.

## Context

The calculations are the core of the app, and will grow from moving a few points to darts, grading and perhaps body models. Python has stronger libraries for that, but the MVP doesn't need them.

## Decision

- `src/pattern/` holds plain functions that take a pattern and measurements and return adjusted pieces. It imports only its own files and packages that don't depend on a display, and uses no browser features.
- Components call these functions and hold no calculations.
- Moving calculations to a Python backend is considered once their complexity calls for it, not in the MVP.

## Consequences

- Calculations are tested without a screen.
- They can move to a server or a shared library without changing the display much.
- Values have to be passed between the two layers explicitly.

## Alternatives rejected

- **Calculations inside components:** less code at first, but hard to test and to move.
- **A separate part for the calculations now:** more setup, with only one part that uses it.
- **A Python backend from the start:** a server to build and host before the calculations need it.
