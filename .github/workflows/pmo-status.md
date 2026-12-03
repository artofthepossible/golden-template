---
description: Weekly plain-English status and audit trail for the app, written as an issue.
on:
  schedule: weekly on monday
  workflow_dispatch:
permissions:
  contents: read
  issues: read
  pull-requests: read
engine: copilot
timeout-minutes: 10
tools:
  github:
    toolsets: [default]
safe-outputs:
  create-issue:
    title-prefix: "[status] "
    labels: [status-report]
    close-older-issues: true
    max: 1
---

# PMO Status

Write a weekly status report for this repository for a business audience.

## Include

- **Shipped this week:** merged PRs, in plain language.
- **In flight:** open PRs and stories, and who is blocking whom.
- **Guardrails:** how many PRs got `guardrails-attention`, how many were fixed before merge, and any security fix PRs opened by agents.
- **Audit trail:** for each merged PR, who requested it, which agents commented or proposed changes, and who approved. Use PR and review data only.
- **Next week:** the top 3 open stories.

Keep it under 300 words. Do not include secret values, personal data, or speculation.
