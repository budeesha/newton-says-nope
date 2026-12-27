#!/usr/bin/env bash
# bash tools/to_main.sh <commit> <episode folder>   Adds a finished episode and its choices to main. Runs on GitHub.
set -euo pipefail
main() {   # a function, because git replaces this file while it runs
git config user.name "github-actions[bot]"; git config user.email "41898282+github-actions[bot]@users.noreply.github.com"; git reset -q --hard
for i in 1 2 3 4 5; do
  git fetch -q origin main && git checkout -q -B library origin/main && git checkout "$1" -- "$2"
  python3 tools/choices.py list; git add "$2" .claude/skills/newton-says-nope/choices.md
  git diff --cached --quiet && exit 0
  git commit -q -m "Add the finished episode $(basename "$2")"; git push -q origin library:main && exit 0; sleep $((i * 3))
done; exit 1
}
main "$@"
