#!/usr/bin/env bash
# Creates scripts/video/.env with Manim (from conda-forge, for Pango) plus the
# edit, local voice (Qwen3-TTS) and Playwright tools. Needs network access. No root required.
set -euo pipefail
cd "$(dirname "$0")"

export MAMBA_ROOT_PREFIX="$PWD/.mamba"
if [ ! -x .tools/bin/micromamba ]; then
  mkdir -p .tools
  curl -Ls https://micro.mamba.pm/api/micromamba/linux-64/latest | tar -xj -C .tools bin/micromamba
fi

.tools/bin/micromamba create -y -p "$PWD/.env" -c conda-forge manim pillow pip
.env/bin/pip install moviepy playwright
# CUDA PyTorch for the voice model; qwen-tts also runs on the CPU without a GPU.
.env/bin/pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu128
.env/bin/pip install qwen-tts soundfile
.env/bin/playwright install ffmpeg

echo "Ready. Chrome is used for recordings (set CHROME_PATH if needed)."
echo "Run: scripts/video/run.sh [traceback] [signaldesk] [--refresh]"
