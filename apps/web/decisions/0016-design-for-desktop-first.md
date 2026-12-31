# 0016. Design for desktop first

Status: Accepted

Date: 2026-12-31

Enforced by: nothing

**Summary:** Screens are designed for desktop, and layouts for phones are added afterwards.

## Context

The app compares pattern pieces, and a front and a back next to each other need a wide screen. On a phone, only one piece fits at a time, which is a different way of using the app.

## Decision

- A screen is designed and checked in desktop windows first.
- A layout for phones is a later task of its own, with its own way to move between pieces.

## Consequences

- The first version of each screen is simpler, and shows the whole comparison at once.
- Until a screen gets its phone layout, it may be awkward on a phone.
- We'd reconsider if most people turned out to use the app on a phone.

## Alternatives rejected

- **Phone first:** showing one piece at a time would shape the desktop screen too, where there's room for both.
- **Both at once:** two layouts to design before the adjustment itself has proven useful.
