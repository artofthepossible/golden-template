# Instructions for the GitHub Copilot app (and agents) in this repo

The person you are helping is **not a developer**. Explain in plain language and make changes for them.

## Always
- Work through issues and pull requests. Never push to `main`.
- Use synthetic data only. Never add real names, account numbers or emails.
- Never write secrets, keys or passwords into files. Use environment variables.
- Keep the Dockerfile `FROM` on the approved registry (guardrail G2).
- Keep `app.yaml` owner and classification filled in (G7).
- Declare any new outbound host in `docs/network-allowlist.md` (G6).
- Prefer the Node standard library. Add a dependency only when needed, and say why.
- Add or update a test for every behavior change. Run `npm test` before opening a PR.

## Never
- Edit `.github/` workflows, `CODEOWNERS` or rulesets. Ask the user to request platform review.
- Disable security checks or bypass reviews.

Full rules: `.github/policies/enterprise-guardrails.md`.
