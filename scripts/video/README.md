# Promo videos

Builds the Traceback and SignalDesk promo videos: a narration line per scene (Qwen3-TTS CustomVoice, a local neural voice), an illustrated Manim animation or a Playwright recording of the live app, then one ffmpeg pass to join them and write WebVTT captions.

## Setup (once)

Needs network access and no root. Chrome is used for recordings (set `CHROME_PATH` if it is not found).

```bash
bash scripts/video/setup.sh
```

This creates `scripts/video/.env` with Manim from conda-forge (Pango is not installed as a system dev package) plus MoviePy, Qwen3-TTS (with CUDA PyTorch when available) and Playwright. The env, tools and caches are gitignored. The voice model (`Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice`, about 4.6 GB) downloads on first use into the Hugging Face cache.

## Build

```bash
npm run video                        # both projects
npm run video -- traceback          # one project
npm run video -- signaldesk --refresh
```

`--refresh` re-records the app clips and re-renders the Manim scenes. Voiceover lines are cached per sentence, voice (`VOICE`, default `aiden`), language and style note (`VOICE_INSTRUCT`) under `.cache/tts/`.

Outputs go to `public/projects/<name>-promo.mp4` and `.vtt`; captions and narration are written in `src/data/projects.ts` under each project's `video` field. Target lengths are 3:00 for Traceback and 2:00-2:15 for SignalDesk (set per project in `build.py`; Traceback uses a narration speed of 0.91, SignalDesk keeps the natural speed of 1.0).

The Traceback recordings use the demo examples added in the Traceback repo (`KeyError from a wrong CSV column name` and `TypeError when an API field is missing`). To record them before the live site is updated, build the Traceback demo (`npm run build:demo` in `frontend/`), serve `frontend/dist-demo` on a local port, and set `TRACEBACK_URL` for the build:

```bash
TRACEBACK_URL="http://127.0.0.1:4180/#/demo" npm run video -- traceback
```

Without `TRACEBACK_URL`, the recorder uses the live GitHub Pages demo.

## Files

- `scenes.py`: Manim scene classes and the palette. Each scene reads `VIDEO_SCENE_SECONDS` so its waits match the voiceover. The Traceback scenes show a buggy 25-line Python and JavaScript script, then the fixed script with a large check mark. SignalDesk scenes use flat colors (no gradient glows) and a plain-language p50/p95 chart.
- `record.py`: Playwright steps that record the Traceback demo examples (a Python CSV KeyError and a JavaScript missing API field, including the practice before/after code), the SignalDesk dashboard and a SignalDesk story page, with an on-screen cursor overlay. Recordings wait for real content (not loading skeletons) and retry once on failure; SignalDesk is opened once before recording so a cold server does not leave skeletons in the clip. `TRACEBACK_URL` can point at a local demo build; the story URL is fixed, so change it in `record.py` if the demo data changes.
- `build.py`: scene list, narration text, Qwen3-TTS CustomVoice (one WAV per sentence with silence trimmed, joined with short pauses), sequential app recordings, Manim render jobs, audio cleanup and loudness normalisation, concat and VTT.
- `setup.sh`, `run.sh`: environment and wrapper scripts.
