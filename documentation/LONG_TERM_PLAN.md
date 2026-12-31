# PatternAdjuster: Technical Plan

> **An early plan, kept for its ideas.** Its Python structure isn't what's used: the app is a web app in TypeScript, described in `apps/web/ARCHITECTURE.md`. What's planned next is in `tasks/`.

## Core Challenges

The project sits at the intersection of **computational geometry**, **3D body modeling**, **computer vision**, and **domain-specific knowledge (flat pattern drafting)**. The hardest problems are:

1. **Reconstructing 2D pattern pieces from arbitrary inputs** (PDFs, hand-drawn photos)
2. **Mapping 2D flat geometry to 3D body forms** accurately enough to justify size adjustments
3. **Maintaining pattern integrity** (seam allowances, grainlines, notches, pattern letters) during manipulation

---

## Research Areas

### 1. Pattern Drafting & Mathematical Foundations
- **Solving methods for flat pattern making**: block/basic sloper systems (British, American, Canadian systems differ)
- **Ease calculations**: wearing ease vs design ease vs style ease
- **Dart mathematics**: how dart intake controls bust/waist shaping, how to redirect darts into pleats/gathers/dartless systems
- **Grade rules**: how commercial grading systems (e.g., Brown's, Tretter) move points on a grid per size increment
- **Key references**: "The Mathematics of Fashion Design" (pattern geometry), principles from pattern drafting textbooks (e.g., Alden Amos, Bill Gibberd)

### 2. 2D-to-3D Body Mapping
- **Body scanning / anthropometry databases**: Normann, SizeUSA, EN 13401 standard body measurements
- **3D body avatars / morphable models**: SMPL body model, CAPE (Clothing Animation from Painted Edges), or lightweight custom ellipsoid+surface models
- **Draping simulation**: how 2D fabric wraps to 3D — the "cone transform" for bust shaping, how ease distribution determines tension lines (bust line, waist line, hip line)
- **Critical concept**: you cannot adjust a pattern without knowing *where the stress points are* on the 3D form — that requires understanding the relationship between 2D seams and 3D garment fit

### 3. Pattern Recognition (Input Processing)
- **Pattern piece detection** from PDFs: line extraction, label/letter recognition, seam allowance identification, grainline arrow detection
- **Pattern piece detection** from photos: dealing with perspective distortion, lighting, fold marks, hand-drawn lines
- **OCR for pattern-specific text**: pattern numbers, size labels, cutting instructions
- **Key libraries**: OpenCV (line detection with Hough transform), Tesseract/OCR for labels, possibly ML-based detection (YOLO variant trained on pattern images)

### 4. CAD & Geometry Engine
- **2D vector manipulation**: affine transforms for scaling, rotation for grainline preservation
- **Bézier/spline curves** for curved edges (armholes, necklines, yokes)
- **Dart manipulation operations**:
  - Slash-and-spread (opening/closing wedges)
  - Dart rotation (moving dart position around a point)
  - Dart transfer (converting one dart into another)
  - Dart elimination and redistribution (into gathers, pleats, yokes)
- **Pattern merging**: combining adjusted pieces back into a printable layout

### 5. Projector Integration
- **Geometric projection correction**: mapping a 2D pattern file onto a physical projection surface with perspective correction (homography)
- **Overlay registration**: how the user aligns projected pattern on fabric (fiducial marks, grid overlays)
- **Real-time adjustment**: if user marks a measurement on the fabric, the projection updates live

---

## High-Level Development Phases

```
Phase 0: Foundation (Months 1-3)
  ├── Body model definition (3D avatar parameters)
  ├── Pattern data structure (the "PatternPiece" class)
  └── Core geometry library (transformations, distance/angle calculations)

Phase 1: Input Processing (Months 3-6)
  ├── PDF pattern loader (extract lines, labels, regions)
  ├── Photo pattern scanner (perspective correction, edge detection)
  └── Manual entry mode (user draws/sketches pattern piece, system interprets)

Phase 2: Measurement-to-Adjustment Engine (Months 6-10)
  ├── Interface for body measurements input
  ├── Block/sloper generation from measurements (not from existing pattern)
  ├── Comparative adjustment: existing pattern vs. target block
  ├── Grading rule application (proportional scaling per region)
  └── User control: which pieces to affect, by how much

Phase 3: Dart Manipulation Suite (Months 10-14)
  ├── Dart rotation tool
  ├── Dart redistribution (to gathers, pleats, princess seams)
  ├── Dart elimination with ease distribution
  └── Waist/hip shaping via dart redirect

Phase 4: Design Generation (Months 14-18)
  ├── Style manipulation interface (add sleeves, change necklines, etc.)
  ├── New pattern generation from adjusted base
  ├── Layout optimization for printing (nesting pieces on paper)

Phase 5: Projector Integration (Months 18-21)
  ├── Projector projection with perspective correction
  ├── Real-time overlay with fabric registration marks
  └── Live adjustment (update projection when user re-measures on fabric)

Phase 6: Polish & Export (Months 21-24)
  ├── PDF export at various scales
  ├── Paper-saving layout exports
  └── Documentation and pattern library
```

---

## Architecture (Recommended)

```
patternAdjuster/
├── core/                    # Domain-agnostic geometry engine
│   ├── transforms.py        # 2D affine/projective transforms
│   ├── curves.py           # Bézier/spline representation
│   ├── topology.py         # Edge/vertex graph of pattern pieces
│   └── measurements.py     # Unit handling, conversions
│
├── body/                    # 3D body model
│   ├── avatar.py           # Parametric human body model
│   ├── drape.py            # 2D→3D draping simulation (simple cone/multicone)
│   └── anthropometry.py    # Standard measurement tables, database
│
├── input/                   # Pattern ingestion
│   ├── pdf_loader.py       # Extract pattern pieces from PDFs
│   ├── scanner.py          # Handle photos/scans with perspective fix
│   ├── manual.py           # Hand-draw pattern pieces UI component
│   └── parser.py           # Interpret lines, labels, seam allowances
│
├── adjust/                  # The adjustment engine
│   ├── block.py            # Generate sloper/block from measurements
│   ├── comparator.py       # Compare existing pattern to target block
│   ├── grader.py           # Apply grading rules
│   ├── darts.py            # Dart manipulation operations
│   ├── scaler.py           # Regional scaling (waist-only, full-length, etc.)
│   └── selector.py         # Choose which pieces to affect
│
├── design/                  # New design generation
│   ├── style_ops.py        # Add/remove design elements (sleeves, collars)
│   ├── generator.py        # Create new pattern designs from adjusted base
│   └── layout.py           # Print-ready page layout / nesting
│
├── projector/               # Projector integration
│   ├── projector.py        # Projector connection, perspective correction
│   ├── overlay.py          # Projection rendering on fabric
│   └── registration.py     # Fiducial mark detection, alignment
│
├── ui/                      # User interface
│   ├── web/                # React-based web UI (or desktop with Electron)
│   └── visualization.py    # Canvas-based 2D pattern display
│
└── tests/
```

---

## Key Technical Risks & Mitigations

| Risk | Mitigation |
|---|---|
| **Pattern input quality is too variable** | Start with well-formatted PDFs only; manual trace overlay for photos; iterative improvement |
| **3D-to-2D mapping is inherently ambiguous** | Use a simplified multi-cone body model (torso = stacked cones/cylinders); make adjustments conservative and clearly approximate |
| **Dart manipulation is mathematically complex** | Implement one operation at a time; validate against known pattern drafting textbooks |
| **Projector perspective distortion varies wildly** | Build a calibration step (user places 4 known points on projected grid) |

---

## What to Prioritize First

1. **The data structure** — what a `PatternPiece` actually *is* (list of connected edges with metadata: seam allowance, grainline, labels, notches). Get this right, and everything else is easier.
2. **A simple 3D body model** (stack of ellipsoids for bust/chest, waist, hips) — enough to orient the garment in 3D space and compute where adjustments matter.
3. **One complete workflow end-to-end** — PDF in → measure → adjust waist on bodice → PDF out. Don't build the whole system before validating one path.