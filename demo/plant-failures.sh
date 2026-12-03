#!/usr/bin/env bash
# Creates a branch with deliberate guardrail violations for act 3 of the demo.
# Fake values only. Push protection may block the fake key: demo repo only, allow it or use the bypass flow.
set -euo pipefail
git checkout -b demo/plant-failures

# G1: hardcoded secret (AWS's published example key, not a real credential)
cat > config.yaml <<'CFG'
database:
  host: claims-db.internal
  password: "SuperSecret123!"
aws_access_key_id: AKIAIOSFODNN7EXAMPLE
CFG

# G2: unapproved base image
sed -i 's#^ARG BASE_IMAGE=.*#ARG BASE_IMAGE=node:14#' Dockerfile

# G4: old vulnerable dependency
node -e "const p=require('./package.json');p.dependencies={lodash:'4.17.15',minimist:'1.2.0'};require('fs').writeFileSync('package.json',JSON.stringify(p,null,2)+'\n')"

# G3: personal data in logs
sed -i "s#const d = { id#console.log('new dispute from customer Jane Doe, acct 4111111111111111');\n        const d = { id#" server.js

git add -A
git commit -m "Add database config and logging (demo: contains planted guardrail violations)"
echo "Push and open a PR: git push -u origin demo/plant-failures"
