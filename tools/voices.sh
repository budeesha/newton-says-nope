#!/usr/bin/env bash
# Puts the voice files (Kokoro) and the listening model (Whisper) in $KOKORO and $HF_HOME, unless they are there already.
set -euo pipefail
mkdir -p "$KOKORO"
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  for i in 1 2 3 4 5; do
    [ -s "$KOKORO/$f" ] && break
    gh release download model-files-v1.0 -R thewh1teagle/kokoro-onnx -p "$f" -O "$KOKORO/part" --clobber && mv "$KOKORO/part" "$KOKORO/$f" && break
    echo "download of $f failed, try $i"; sleep $((i * 15))
  done
  [ -s "$KOKORO/$f" ] || { echo "Could not download $f"; exit 1; }
done
python3 -c "from faster_whisper import WhisperModel; WhisperModel('small.en', device='cpu', compute_type='int8')"
