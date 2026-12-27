#!/usr/bin/env bash
# Refuses a video when its branch changed a shared file. Runs on GitHub.
set -euo pipefail
git fetch -q origin main; base=$(git merge-base origin/main HEAD)
bad=$(git diff --name-only "$base" HEAD | grep -vE '^(episodes/[a-z0-9-]+/|long/episodes/[a-z0-9-]+/|posts/|request\.json$|long/request\.json$|given-up\.txt$)' || true)
[ -z "$bad" ] || { echo "Shared files were changed. Undo these changes:"; echo "$bad"; exit 1; }
for d in $(git diff --name-only "$base" HEAD | grep -oE '^(long/)?episodes/[a-z0-9-]+' | sort -u); do
  if git cat-file -e "$base:$d" 2>/dev/null; then echo "$d is a finished video. Use a new topic name"; exit 1; fi
done
