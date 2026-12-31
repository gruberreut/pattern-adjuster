# 0018. Outlines are sewing lines, without seam allowance

Status: Accepted

Date: 2026-12-31

Enforced by: nothing

**Summary:** A piece's outline is the line it's sewn on, and a seam allowance is only added around the finished result.

## Context

Pieces meet at the sewing line. A seam allowance moves the outline outward, by a width that people choose and that can differ per edge.

## Decision

- The outlines in `src/pattern/` never include a seam allowance, and adjustments and checks work on the sewing line.
- An allowance is an extra outline, made from the adjusted piece when it's shown or exported.
- While there's no allowance, the screen and the exported pieces say so.

## Consequences

- Edges that are sewn together can be compared directly.
- Allowances can be added later without changing any adjustment.
- A loaded pattern that includes allowances has to have them removed first.

## Alternatives rejected

- **Outlines with the allowance included:** corners and curves have other lengths there than on the sewing line, so edges that match when they're sewn wouldn't match in the calculation.
