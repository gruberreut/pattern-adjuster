# PatternAdjuster: MVP Plan

## Goal

Take a free basic dress block → adjust shoulder width → show the adjusted pieces, all modified correctly.

---

## Step 1: The Input — A Standard Basic Bodice Block

A basic bodice block (sloper) is one of the most documented free pattern resources. I'd start with the **standard sloper** format, which has the front bodice, back bodice, and sleeve — typically defined by a set of standard measurements (bust 34", waist 24", back width 14", etc.).

The block is defined by points and curves:

```
Key points for a basic bodice block:

Front bodice:
  - Neck point (shoulder/neck intersection)
  - Shoulder point (shoulder/armhole intersection)
  - Armhole curve (scye)
  - Side seam
  - Waist line
  - Bust line
  - Armhole depth (bust line to underarm)

Back bodice:
  - Neck point (back)
  - Shoulder point (back)
  - Armhole curve (deeper than front)
  - Side seam
  - Waist line
  - Full back width

Sleeve (if included):
  - Sleeve cap (matches armhole)
  - Sleeve length line
  - Underarm seam
```

There are free downloadable PDF blocks from:
- **Sandra Betzina** (Vogue Patterns sloper)
- **The Pattern Review website** (bodice sloper in various sizes)
- **Tunnicliffe's "Pattern Cutting"** (public domain blocks)

For the MVP, I'll represent the block **as coordinate geometry** (lists of 2D points and Bézier curves), not as images. This makes manipulation mathematical rather than pixel-based.

---

## Step 2: The Adjustment — Shoulder Width Increase

When shoulder width increases (say, +1" on each side):

**Pieces affected:**

| Piece | What changes | Why |
|---|---|---|
| Front bodice | Shoulder point moves outward, armhole curve extends, neckline shifts slightly | Shoulder point moved → armhole must reconnect to same underarm point |
| Back bodice | Shoulder point moves outward, armhole curve extends (more than front, because back armhole is deeper) | Same reason; back armhole is typically 0.5"-1" deeper than front |
| Sleeve (optional) | Sleeve cap widens to match new armhole circumference | Sleeve must match adjusted armhole |

**The math of the adjustment:**

```
Original:  shoulder_width = SP_front.x - SP_back.x  (roughly)
New:       shoulder_width' = shoulder_width + delta

Front shoulder point:  SP' = SP + (delta/2, 0)  (shifted outward, with small vertical adjustment)
Back shoulder point:   SP' = SP - (delta/2, 0)  (shifted outward, with small vertical adjustment)

Then: recalculate armhole curves (cubic Bézier) to go from new shoulder point
      to the same underarm point, preserving the curve's character.

Check: total armhole circumference must increase by approximately the same
       amount the shoulder widened (to maintain sleeve fit).
```

The key challenge: **the neckline shoulder point stays fixed** (that's the anchor). Only the **shoulder point** (where shoulder meets armhole) moves. This means the shoulder line lengthens, and the armhole curve stretches to connect the new shoulder point to the unchanged underarm point.

---

## Step 3: Verification

After adjustment, check:

1. **Shoulder line length** changed by the target amount (± tolerance)
2. **Side seams still align** at shoulder (front and back shoulder points are at same height/position when pinned)
3. **Armhole curve** is smooth (no kinks or discontinuities)
4. **Sleeve cap** (if present) matches new armhole circumference within tolerance
5. **Bust line, waist line, and necklines** are still geometrically sound (no impossible curves)

---

## Step 4: Output

Display:
- Original vs. adjusted pattern pieces side by side
- A visual diff highlighting the changed regions
- Export to PDF at 1:1 scale (full-size print) or 1:4 (quarter scale for testing)

---

## Minimal Scope (What NOT to do in MVP)

- No photo-based pattern input (that's Phase 1 complexity)
- No 3D body modeling (start with a fixed, known block)
- No projector integration
- No pattern input from user's own scanned drawings
- No multi-size grading (just one user-driven adjustment)
- No automatic block generation (use a fixed, hand-modeled block)

---

## File Structure for MVP

```
patternAdjuster/
├── blocks/
│   └── basic_dress.py          # The raw coordinates/curves of a standard sloper
│                               # (hardcoded from a published block, ~80 points)
├── adjust/
│   └── shoulder.py             # Shoulder width adjustment logic
│                               # Takes (block, delta) → returns (adjusted_block)
├── display/
│   └── canvas.py               # Simple 2D plot of original + adjusted, side by side
│                               # (matplotlib for MVP, swap to Pixi/React canvas later)
├── export/
│   └── pdf.py                  # Full-size or quarter-scale PDF export
├── tests/
│   └── test_shoulder.py        # Verify the adjustment makes geometric sense
└── main.py                     # CLI entry point: python main.py --delta 1.0
```

---

## Example Flow

```bash
python main.py --block basic_dress --shoulder_delta 1.0 --output adjusted_block.pdf
```

This reads the hardcoded basic dress block, increases shoulder width by 1" on each side, recalculates all affected curves, and outputs a print-ready PDF showing the result.

---

## Effort Estimate

The entire MVP could be a **Python script of ~300-500 lines** if we use matplotlib for visualization. The hardest part is accurately defining the original block in coordinates (you'd digitize a published block — that's the "find free pattern" step).