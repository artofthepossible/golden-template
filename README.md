# Golden template: governed no-code to DevOps

A starter repo for non-developers building apps with the GitHub Copilot app, with enterprise guardrails already in place.
Contains a tiny working app (Dispute Intake Tracker, synthetic data), a container build, security scanning, and agentic workflows that coach the author.

## Use it
1. Mark this repo as a **template repository**, then create a new repo from it.
2. `scripts/setup-template.sh OWNER/NEW_REPO` applies the ruleset, security features and labels.
3. `gh extension install github/gh-aw && gh aw compile`, then commit the generated `.lock.yml` files and set the Copilot token secret.
4. Edit `app.yaml` (owner, classification). Update `CODEOWNERS` team names.
5. Set repo variable `APPROVED_BASE_IMAGE` to your registry image (CI falls back to `node:22-alpine` for demos).
6. Open the repo in the Copilot app and type `/new-app`, or file an issue with the **App idea** template.

## What's inside
| Path | Purpose |
|---|---|
| `server.js`, `public/`, `test/` | Starter app and tests (`npm test`) |
| `Dockerfile` | Container build, approved base image (G2) |
| `app.yaml` | Owner and data classification (G7) |
| `.github/copilot-instructions.md` | Keeps the Copilot app inside the guardrails |
| `.github/prompts/` | Slash commands for workers: `/new-app` (idea to governed PR) and `/explain-finding` |
| `.github/policies/enterprise-guardrails.md` | Rules G1-G7 the agents quote |
| `.github/workflows/*.md` | Agentic workflows: idea-to-issues, policy-coach, security-coach, pmo-status |
| `.github/workflows/ci.yml, codeql.yml, dependency-review.yml` | Build, test, SBOM, code scanning, dependency gate |
| `.github/rulesets/main-protection.json` | PR + CODEOWNERS approval + required checks |
| `demo/plant-failures.sh` | Plants a secret, bad base image, vulnerable deps and PII logging for act 3 |

## Demo flow
1. File an **App idea** issue and watch `idea-to-issues` create stories.
2. Have the Copilot app build from the stories (it follows `copilot-instructions.md`).
3. Run `demo/plant-failures.sh`, push, open a PR. Policy Coach and Security Coach comment, a draft fix PR appears.
4. Reviewer approves, CI builds and produces the SBOM, PMO status summarizes the audit trail.
5. `demo/reset.sh` to repeat.

Placeholders to replace: `@org/...` teams, `registry.example.com`, `security@example.com`.
