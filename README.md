# BME 5420: Mechanobiology Interactive Web App

An open-access, interactive teaching web app for **BME 5420 (Mechanobiology)**—starting with a **Focal Adhesion Puzzle Builder**, **Condition Sliders**, **Lab Bench Perturbations**, and **Micro-to-Macro Animations**.

> **Status:** Foundational directory setup (placeholder structure; interactive app code not yet added).

---

## Project Structure

- **`content/`** — Human-readable teaching content (focal adhesion components, embedded quiz questions, condition slider rules, and Lab Bench perturbations). Designed so collaborators can edit text and quizzes directly on GitHub without touching app code.
- **`docs/`** — Guides for collaborators and an overview of how the modules fit together.
- **`public/assets/`** — Static images, diagrams, or icons served directly by the web app.
- **`src/`** — Application code (interactive puzzle builder, Lab Bench, micro-to-macro animations, quiz UI, and ephemeral browser session progress tracking).

---

## Next Steps

1. Review and refine the placeholder structure in `content/` and `docs/`.
2. Initialize Git, push to a public GitHub repository, and connect it to Vercel for automatic public hosting and Pull Request preview links.
3. Build the interactive Focal Adhesion prototype in `src/`.
