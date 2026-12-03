---
description: Turns a plain-language app idea into a spec, user stories and labeled issues inside the golden-template repo.
on:
  issues:
    types: [labeled]
    names: [app-idea]
permissions:
  contents: read
  issues: read
engine: copilot
timeout-minutes: 10
tools:
  github:
    toolsets: [default]
safe-outputs:
  create-issue:
    title-prefix: "[story] "
    labels: [story, agent-proposed]
    max: 6
  add-comment:
    max: 1
---

# Idea to Issues

A non-developer filed issue #${{ github.event.issue.number }} describing an app idea in plain language.

## Task

1. Read the issue. Identify who uses the app, the main job it does, and the data involved.
2. Read `.github/policies/enterprise-guardrails.md` and `app.yaml` if present.
3. Create 3 to 6 small issues, each a user story with:
   - "As a <role>, I want <goal>, so that <benefit>"
   - 2 to 4 acceptance criteria written in plain language
   - A "Guardrails" line naming any rules G1 to G7 that apply (for example G3 if the story handles customer data)
4. Always include one story for "declare owner and data classification in `app.yaml`" (G7).
5. Comment on the original issue with a short summary and a list of the stories you created. Ask the author to confirm or correct the data classification.

## Boundaries

- Do not invent requirements. If the idea is unclear, ask up to 3 clarifying questions in the comment instead of creating stories.
- Use synthetic example data only.
