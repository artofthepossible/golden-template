#!/usr/bin/env bash
set -euo pipefail
git checkout main
git branch -D demo/plant-failures 2>/dev/null || true
echo "Reset. Close the demo PR and delete the remote branch if pushed."
