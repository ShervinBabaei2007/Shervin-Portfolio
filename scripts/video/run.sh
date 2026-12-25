#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [ ! -x .env/bin/python ]; then
  echo "Missing scripts/video/.env. Run: bash scripts/video/setup.sh" >&2
  exit 1
fi
exec .env/bin/python build.py "$@"
