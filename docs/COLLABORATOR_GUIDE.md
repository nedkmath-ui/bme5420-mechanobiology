# Collaborator Guide (Editing Content Without Coding)

Welcome! **Focal Factory** keeps all teaching text and quiz questions separate from the visual/UI code so you can type and update course content directly on GitHub in your browser.

---

## Where to Edit Content

All text for the **Focal Adhesion Puzzle Builder & Mini-Quizzes** lives in two files:

1. **`content/focal-adhesion/components.json`**
   - Layer labels & summaries (`Integrin Signaling Layer`, `Force Transduction Layer`, `Actin Regulatory Layer`)
   - For each of the 10 proteins (`alpha-integrin`, `beta-integrin`, `paxillin`, `fak`, `src`, `talin`, `vinculin`, `p130cas`, `zyxin`, `vasp`):
     - `traySummary` — short clue shown on the Parts Tray card
     - `placementHint` — hint the Robot gives if a student drops the piece in the wrong spot
     - `roleSummary` — main takeaway shown in the final summary / study sheet

2. **`content/focal-adhesion/quizzes.json`**
   - For each of the 10 proteins:
     - `robotPrompt` — line the Robot speaks when popping up the quiz
     - `roleQuestion.prompt`, `correctRole` (`"structural"`, `"signaling"`, or `"both"`), `explanation`, and optional `wrongRoleFeedback` (per wrong role choice)
     - `functionQuestion.prompt`, `options` (`a`, `b`, `c`, `d` — each with `text` and optional `feedback` shown when that wrong choice is picked), `correctOptionId`, and `explanation`
   - **Tip:** Because MCQ options are shuffled when displayed, avoid referencing option letters (like "Choice C") inside `explanation` or `feedback`.

*(Note: `conditions.json` and `perturbations.json` are reserved placeholders for future Condition Sliders and Lab Bench modes.)*

---

## Role Rubric (Question 1)

Because every focal adhesion protein physically interacts and responds to cues, Question 1 uses a clear load-bearing rubric shown directly to students:
- **Structural:** Primarily load-bearing (`alpha-integrin`, `beta-integrin`, `vinculin`)
- **Signaling:** Non-load-bearing biochemical or regulatory role (`paxillin`, `fak`, `src`, `p130cas`)
- **Both:** Load-bearing with a dynamic mechanosensitive, regulatory, or remodeling role (`talin`, `zyxin`, `vasp`)

---

## How to Edit Safely on GitHub

1. Open `content/focal-adhesion/components.json` or `quizzes.json` on GitHub.
2. Click the **Edit (pencil) icon** in the top-right corner.
3. Update text inside `"..."` quotes—keep the quotes, commas, and `id` / `correctRole` / `correctOptionId` fields intact.
4. Choose **Create a new branch for this commit and start a pull request**.
5. Vercel automatically posts a live **Preview Link** on your Pull Request so you and your co-authors can test the updated quizzes in your browser before merging to `main`.
