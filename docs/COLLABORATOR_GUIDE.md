# Collaborator Guide (Editing Content Without Coding)

Welcome! This project keeps **teaching content** separate from **application code** so you can update descriptions, quiz questions, condition scenarios, and Lab Bench perturbations right from GitHub in your web browser.

---

## Where to Edit Content

All teaching materials for the Focal Adhesion prototype live inside:

```text
content/focal-adhesion/
├── components.json     # Puzzle pieces (descriptions, roles, hints)
├── quizzes.json        # Embedded component & prediction quiz questions
├── conditions.json     # Slider parameters (e.g., stiffness, tension) & expected effects
└── perturbations.json  # Lab Bench perturbations (drugs, mutations, knockdowns)
```

---

## How to Propose an Edit on GitHub

1. Open the file you want to edit in the GitHub repository.
2. Click the **Edit (pencil) icon** in the top-right corner of the file view.
3. Update the text inside quotation marks (`"..."`), keeping commas and brackets intact.
4. Scroll down, enter a short note describing what you changed, and select **Create a new branch for this commit and start a pull request**.
5. Vercel will automatically generate a **Preview Link** on your Pull Request so the teaching team can test your changes live before merging them into the main course site.
