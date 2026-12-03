#!/usr/bin/env bash
# Applies org guardrails to a repo created from this template.
# Usage: scripts/setup-template.sh OWNER/REPO   (needs: gh auth login with admin rights)
set -euo pipefail
REPO="${1:?usage: setup-template.sh OWNER/REPO}"

echo "Enabling security features on $REPO"
gh api -X PATCH "repos/$REPO" --input - <<JSON >/dev/null
{ "security_and_analysis": {
    "secret_scanning": {"status": "enabled"},
    "secret_scanning_push_protection": {"status": "enabled"} } }
JSON
gh api -X PUT "repos/$REPO/vulnerability-alerts" >/dev/null
gh api -X PUT "repos/$REPO/automated-security-fixes" >/dev/null

echo "Applying main branch ruleset"
gh api -X POST "repos/$REPO/rulesets" --input .github/rulesets/main-protection.json >/dev/null

echo "Creating labels"
for l in app-idea story agent-proposed security guardrails-pass guardrails-attention status-report; do
  gh label create "$l" --repo "$REPO" --force >/dev/null
done

echo "Done. Next: gh aw compile && commit the .lock.yml files, then set the Copilot token secret."
