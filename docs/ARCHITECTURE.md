# Architecture Overview

> **Status:** Planned foundational structure (application code will be added in `src/` in upcoming steps).

---

## Core Design Principles

1. **Zero-Server Client-Side App:** Runs entirely in the student's browser so an entire lecture hall can use the site simultaneously with no backend costs or logins.
2. **Ephemeral Session State (`src/state/`):** Uses browser session cookies / storage to track puzzle completion, quiz answers, and whether a student has demonstrated mastery during their session.
3. **Content Separated from Code (`content/`):** All mechanobiology domain text, quizzes, conditions, and perturbations are stored as structured JSON files so collaborators can edit content without touching UI logic.

---

## Planned Interactive Views (`src/components/`)

- **`puzzle-builder/`** — Drag-and-drop / click-to-assemble Focal Adhesion builder with embedded component quizzes.
- **`lab-bench/`** — Condition sliders (e.g., ECM stiffness, contractile tension) and perturbation toggles with "predict first, then observe" quizzes.
- **`animations/`** — Animated molecular responses and a **Micro ↔ Macro zoom** view connecting single-adhesion force transmission to whole-cell / tissue-level mechanics.
- **`quiz/`** — Shared embedded knowledge check cards and mastery feedback.
