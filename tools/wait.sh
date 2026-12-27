#!/usr/bin/env bash
# Waits (up to 9 minutes per call) for GitHub's result of the last commit, then downloads it to results/.
SHA="${1:-$(git rev-parse HEAD)}"; URL="https://github.com/budeesha/newton-says-nope/releases/download/run-$SHA"
get() { curl -fsSL -o "results/$1" "$URL/$1" 2>/dev/null; }
if [ -z "$1" ] && ! git diff --name-only HEAD~1 HEAD | grep -qx request.json; then
  echo "The last commit did not change request.json, so GitHub is not rendering it."; exit 1
fi
mkdir -p results; rm -f results/{status.json,log.txt,sheet1.jpg,sheet2.jpg,contact.jpg,video.mp4}
for _ in $(seq 54); do
  if get status.json; then
    cat results/status.json; echo; get log.txt; tail -40 results/log.txt; get sheet1.jpg; get sheet2.jpg; get contact.jpg; get video.mp4 && echo "VIDEO $URL/video.mp4"
    grep -q '"result":"success"' results/status.json && exit 0
    echo "The run FAILED. See results/log.txt"; exit 1
  fi
  sleep 10
done
echo "Still waiting for run-$SHA. Run this again."; exit 2
