# Focal Factory — BME 5420 Mechanobiology

An open-access, interactive **2D cartoon focal adhesion puzzle builder and quiz web app** built for **BME 5420 (Mechanobiology)** by Jillian Philippo and Nathaniel Matthew.

- **Live App:** https://bme5420-mechanobiology.vercel.app
- **Editable Teaching Content:** [`content/focal-adhesion/`](content/focal-adhesion/) (see [`docs/COLLABORATOR_GUIDE.md`](docs/COLLABORATOR_GUIDE.md))

---

## Running Locally

```bash
npm install
npm run dev
```

To create a production build locally:

```bash
npm run build
```

---

## Project Structure

- `content/focal-adhesion/` — Human-editable JSON files for the 10 focal adhesion proteins (`components.json`) and embedded quizzes (`quizzes.json`), plus reserved placeholders (`conditions.json`, `perturbations.json`) for future Condition Sliders and Lab Bench modes.
- `src/components/` — Interactive Focal Adhesion stage (Kurzgesagt/BioRender flat geometric style), Parts Tray, Robot Helper mascot, Pop-up Quiz modal, and Mastery Summary.
- `src/state/` — Ephemeral browser session tracking (cookies + `sessionStorage`) for placement state and first-try quiz accuracy.
- `src/styles/` — Playful workshop UI theme and animations.
