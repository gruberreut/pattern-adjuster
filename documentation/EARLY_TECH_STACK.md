# PatternAdjuster: Tech Stack

> **An early proposal, replaced for the web app** by the stack record in `apps/web/decisions/`. Check its tools and licenses again before using any of them.

## Stack Pricing

Everything I listed is **free and open source**:

| Library | License | Cost |
|---|---|---|
| NumPy / SciPy | BSD-3 | Free |
| shapely | BSD-3 | Free |
| OpenCV | Apache 2.0 | Free |
| pdfplumber / pdf2image | MIT | Free |
| FastAPI | MIT | Free |
| React / Pixi.js | MIT | Free |
| Tesseract | BSD-3 | Free |

No paid dependencies in the stack. The only thing that *could* cost is commercial-grade 3D body data (some anthropometric databases charge), but for an MVP we use publicly available standard block measurements.

---

## Recommended Tech Stack

| Layer | Choice | Rationale |
|---|---|---|
| **Core logic** | Python (NumPy, SciPy) | Best math library ecosystem; easy C extension later if needed |
| **2D geometry** | `shapely`, custom Bézier solver | Well-tested geometry primitives |
| **3D body** | Custom ellipsoid model → optional `trimesh` for mesh visualization | Start simple; don't import full Blender |
| **Pattern I/O** | `pdf2image`, OpenCV, `pdfplumber` | Robust PDF and image extraction |
| **UI** | React + Canvas (or Pixi.js for performance) | Pattern display is interactive 2D; need precise mouse interactions |
| **Projector** | `pygazebo` / custom projection via `projector-ctl` + image rendering | Could also use `opencv-projector-calibration` if the projector is a smart device |
| **Backend** | FastAPI (if web) or PyQt (if desktop) | FastAPI for web, PyQt for local desktop (projector needs low-level graphics) |

---

## Licensing Notes

- **NumPy / SciPy**: BSD-3 — allows commercial use, modification, distribution
- **shapely**: BSD-3 — same
- **OpenCV**: Apache 2.0 — allows commercial use, requires attribution
- **pdfplumber**: MIT — allows commercial use, modification, distribution
- **FastAPI**: MIT — same
- **React / Pixi.js**: MIT — same
- **Tesseract**: BSD-3 — same

No copyleft licenses (GPL) are present, so there are no viral licensing risks. All dependencies are safe for commercial or open-source distribution.