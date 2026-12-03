# Enterprise Guardrails (read by the policy-coach agent)

Each rule has an ID, a plain-English reason, and how to fix it. Keep rules short so the agent can quote them.

| ID | Rule | Why it matters | How to fix |
|----|------|----------------|------------|
| G1 | No secrets, keys, tokens or passwords in code or config | Anyone with repo access could use them | Move the value to an environment variable or the org secret store |
| G2 | Dockerfile base image must come from the approved registry `registry.example.com/approved/*` | Approved images are patched and scanned | Change the `FROM` line to an approved image |
| G3 | No personal data (names, account numbers, emails, SSNs) in logs or sample data | Logs are widely readable and retained | Mask or remove the field; use synthetic data |
| G4 | Dependencies must have no known critical or high vulnerabilities | Known flaws are the easiest way in | Upgrade to the patched version Dependabot suggests |
| G5 | Changes to `.github/`, `Dockerfile`, or auth code need review from `@org/platform-reviewers` | Pipeline and access changes affect every app | Request review from the CODEOWNERS team |
| G6 | New outbound network calls must be listed in `docs/network-allowlist.md` | Prevents data leaving to unknown places | Add the host and a one-line reason |
| G7 | App must declare an owner and data classification in `app.yaml` | Needed for audit and incident response | Fill in `owner:` and `classification:` |
