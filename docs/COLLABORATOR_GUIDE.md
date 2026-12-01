# Collaborator Guide (Editing Content Without Coding)

Welcome! **Focal Factory** keeps all teaching text and quiz questions separate from the visual/UI code so you can type and update course content directly on GitHub in your browser.

---

## Where to Edit Content

All text for the **Focal Adhesion Puzzle Builder & Mini-Quizzes** lives in two files:

1. **`content/focal-adhesion/components.json`**
   - Layer labels & summaries (`Integrin Signaling Layer`, `Force Transduction Layer`, `Actin Regulatory Layer`)
   - For each of the 9 proteins (`alpha-integrin`, `beta-integrin`, `paxillin`, `fak`, `talin`, `vinculin`, `p130cas`, `zyxin`, `vasp`):
     - `traySummary` — short clue shown on the Parts Tray card
     - `placementHint` — hint the Robot gives if a student drops the piece in the wrong spot
     - `roleSummary` — main takeaway shown in the final summary / review view

2. **`content/focal-adhesion/quizzes.json`**
   - For each of the 9 proteins:
     - `robotPrompt` — line the Robot speaks when popping up the quiz
     - `roleQuestion.prompt`, `correctRole` (`"structural"`, `"signaling"`, or `"both"`), and `explanation`
     - `functionQuestion.prompt`, `options` (`a`, `b`, `c`, `d`), `correctOptionId`, and `explanation`

*(Note: `conditions.json` and `perturbations.json` are reserved placeholders for future Condition Sliders and Lab Bench modes.)*

---

## How to Edit Safely on GitHub

1. Open `content/focal-adhesion/components.json` or `quizzes.json` on GitHub.
2. Click the **Edit (pencil) icon** in the top-right corner.
3. Replace `[PLACEHOLDER: ...]` text inside `"..."` quotes—keep the quotes, commas, and `id` / `correctRole` / `correctOptionId` fields intact.
4. Choose **Create a new branch for this commit and start a pull request**.
5. Vercel automatically posts a live **Preview Link** on your Pull Request so you and your co-authors can test the updated quizzes in your browser before merging to `main`.
