#!/usr/bin/env bash
# bash tools/make.sh test|video <episode> [slot]   Voice, timing, sound, then pictures (test) or the whole video. Results in build/.
# KOKORO: folder with kokoro-v1.0.onnx and voices-v1.0.bin. GL=gpu on a computer with a graphics card. PY: the python to use.
set -euo pipefail
MODE=$1; E=$2; SLOT=${3:-}; PY=${PY:-python3}; GL=${GL:-cpu}; N=${PARTS:-4}
[[ $E =~ ^[a-z0-9-]{1,60}$ ]] || { echo "bad episode name"; exit 1; }
rm -rf build; mkdir -p build
$PY tools/check.py text "$E" $SLOT
node --check "episodes/$E/story.js"
[ -z "$SLOT" ] || { $PY tools/choices.py check "episodes/$E" "$SLOT"; $PY tools/facts.py "episodes/$E"; }
$PY sound/voice.py "$E" "$KOKORO"
$PY sound/align.py "$E"
$PY sound/sound.py "$E"
if [ "$MODE" = test ]; then
  node render/render.mjs --episode "$E" --gl "$GL" --size 540x960 --test 1 --out build/s
  $PY tools/sheet.py
else
  pids=(); for p in $(seq "$N"); do node render/render.mjs --episode "$E" --gl "$GL" --part "$p/$N" --out "build/p$p.mp4" & pids+=($!); echo "file 'p$p.mp4'" >> build/list.txt; done
  for p in "${pids[@]}"; do wait "$p"; done
  ffmpeg -y -loglevel error -f concat -i build/list.txt -i build/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart build/video.mp4
  ffmpeg -y -loglevel error -i build/video.mp4 -vf "fps=1/1.5,scale=240:-2,tile=8x5" -frames:v 1 -update 1 build/contact.jpg
  $PY tools/check.py video "$E"
fi
