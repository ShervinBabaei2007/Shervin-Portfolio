"""Builds the Traceback and SignalDesk promo videos.

For each scene: make a voiceover line with Qwen3-TTS (a local neural voice on
the GPU), render the matching Manim scene (or record the live app with
Playwright), give every segment the same format, then join them with ffmpeg and
write the WebVTT captions.

Usage:
  scripts/video/run.sh [traceback] [signaldesk] [--refresh]
Outputs:
  public/projects/<name>-promo.mp4, public/projects/<name>-promo.vtt
"""
from __future__ import annotations

import argparse
import concurrent.futures
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
PUBLIC = ROOT / "public" / "projects"
CACHE = HERE / ".cache"
SCENES_PY = HERE / "scenes.py"

WIDTH, HEIGHT, FPS = 1280, 720, 30
VOICE_MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice"
VOICE = "aiden"
LANGUAGE = "English"
VOICE_INSTRUCT = (
    "Warm, friendly, conversational tech narrator for a product demo video. "
    "Clear and upbeat, natural pacing, like talking to one person."
)
LEAD = 0.4
TAIL = 1.05
GAP = 0.5

SPECS = {
    "traceback": {
        "title": "Traceback",
        "target": (175, 185),
        "speed": 0.91,
        "scenes": [
            {
                "kind": "manim",
                "cls": "TracebackTitle",
                "narration": "Traceback turns Python and JavaScript errors into plain English, right on your computer.",
            },
            {
                "kind": "manim",
                "cls": "TracebackProblem",
                "narration": "An error log says where your program stopped. It rarely says why, or how to fix it.",
            },
            {
                "kind": "manim",
                "cls": "TracebackCodePython",
                "narration": "Here is a 25-line Python budget script with one wrong key. It asks for a column called total, but the CSV column is called amount. Python raises KeyError.",
            },
            {
                "kind": "record",
                "clip": "traceback-python",
                "offset": 0.8,
                "narration": "We put this script in the Traceback demo. Before any AI runs, it extracts KeyError, category validation, severity Medium, and a stable fingerprint. Then it explains what happened, where, why, and how to fix it. The practice section shows the exact change: total becomes amount, with before and after code side by side.",
            },
            {
                "kind": "manim",
                "cls": "TracebackPythonFixed",
                "narration": "Back in the file, we change one key. The script runs. Traceback found the line, and the fix took one change.",
            },
            {
                "kind": "manim",
                "cls": "TracebackCodeJS",
                "narration": "Now JavaScript: a 25-line dashboard script expects a weekly list from the API, but the API never sent that field. Calling map on undefined throws a TypeError.",
            },
            {
                "kind": "record",
                "clip": "traceback-js",
                "offset": 0.8,
                "narration": "In the demo, the JavaScript example runs the same steps: TypeError, category type, severity Medium, and a new fingerprint. The value before map is undefined, because the API has no weekly field. It points to line 14 and line 13, where the list came from. The fix defaults the list to an empty array.",
            },
            {
                "kind": "manim",
                "cls": "TracebackJSFixed",
                "narration": "Back in the file, one line adds that default. The dashboard renders. Traceback found the line, and the fix took one change.",
            },
            {
                "kind": "manim",
                "cls": "TracebackFlow",
                "narration": "Under the hood, rules parse the error, set its category, and build a fingerprint. A local AI model only explains it. If the model is offline, a labelled backup answer works.",
            },
            {
                "kind": "manim",
                "cls": "TracebackFingerprint",
                "narration": "The fingerprint hashes the language, error type, message, and top frame. The same error on Linux or Windows gets the same fingerprint. A different error gets a new one.",
            },
            {
                "kind": "manim",
                "cls": "TracebackQuestions",
                "narration": "Every explanation answers six questions: What happened? Where? Why? How do I fix it? What should I learn? How do I prevent it? Every AI reply is checked before you see it.",
            },
            {
                "kind": "manim",
                "cls": "TracebackStats",
                "narration": "The committed benchmark gets 174 of 186 detection decisions right, with no false positives. 180 automated tests run in CI, and version 1.2.0 is on the VS Code Marketplace.",
            },
            {
                "kind": "manim",
                "cls": "TracebackOutro",
                "narration": "Stop guessing what your errors mean. Try the live demo now, and read the case study.",
            },
        ],
    },
    "signaldesk": {
        "title": "SignalDesk",
        "target": (120, 135),
        "speed": 1.0,
        "scenes": [
            {
                "kind": "manim",
                "cls": "SignalDeskTitle",
                "narration": "SignalDesk reads dozens of news feeds, groups reports of the same event, and shows where outlets agree and differ.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskProblem",
                "narration": "Three sites report one event. One says twelve. Another says fifteen. Reports use different words, and their numbers do not match.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskPipeline",
                "narration": "The server fetches feeds on a schedule and groups reports with shared headline words within 48 hours. Then it compares their claims. AI is optional; the rules still run without any API key.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskRules",
                "narration": "Every claim gets one label. Agreed: two or more outlets say the same thing, with numbers within five percent. Disputed: the numbers differ by more than five percent. Single: only one outlet reports it, so it stays apart. The app never picks a winner.",
            },
            {
                "kind": "record",
                "clip": "signaldesk-dashboard",
                "offset": 0.7,
                "narration": "In the live demo, choose Browse read-only. No sign-up is needed. You see grouped stories, the latest articles, a seven-day sentiment chart, a daily brief, and the signal feed.",
            },
            {
                "kind": "record",
                "clip": "signaldesk-story",
                "offset": 1.2,
                "narration": "Open a story to see the full picture: what outlets agree on, where the numbers differ, and claims only one outlet reports. Every claim links back to its source.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskHealth",
                "narration": "Latency is how long one fetch takes. p50 is the time half of fetches finish under. p95 is the time 95 out of 100 finish under, so slow runs stand out. SignalDesk records both, and a dead feed counts as a failure.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskGuard",
                "narration": "Visitors can add their own feeds, so every link and redirect is checked. Private network addresses are blocked, and the request only connects to the address it checked. Each visitor workspace stays private.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskStats",
                "narration": "The repo includes 332 automated tests, with fakes for the network and the model. No API keys are needed, and the demo is read-only.",
            },
            {
                "kind": "manim",
                "cls": "SignalDeskOutro",
                "narration": "Don't just read the news. Compare it. Try the live demo now, and read the case study.",
            },
        ],
    },
}

POSTERS = {
    "traceback": "/projects/traceback-wordmark.webp",
    "signaldesk": "/projects/signaldesk-wordmark.webp",
}


def ffmpeg_bin() -> str:
    local = HERE / ".env" / "bin" / "ffmpeg"
    return str(local) if local.exists() else (shutil.which("ffmpeg") or "ffmpeg")


def ffprobe_bin() -> str:
    local = HERE / ".env" / "bin" / "ffprobe"
    return str(local) if local.exists() else (shutil.which("ffprobe") or "ffprobe")


def run(cmd: list[str], env: dict | None = None) -> str:
    result = subprocess.run(cmd, env=env, capture_output=True, text=True)
    if result.returncode != 0:
        tail = "\n".join((result.stderr or result.stdout).strip().splitlines()[-12:])
        raise RuntimeError(f"Command failed ({result.returncode}): {' '.join(cmd[:3])}\n{tail}")
    return result.stdout


def file_hash(*paths: Path) -> str:
    digest = hashlib.sha256()
    for path in paths:
        digest.update(path.read_bytes())
    return digest.hexdigest()[:8]


def probe_duration(path: Path) -> float:
    out = run([ffprobe_bin(), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)])
    return float(out.strip())


def split_sentences(text: str) -> list[str]:
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]


_MODEL = None


def _model():
    global _MODEL
    if _MODEL is None:
        import torch
        from qwen_tts import Qwen3TTSModel

        device = "cuda:0" if torch.cuda.is_available() else "cpu"
        dtype = torch.bfloat16 if device.startswith("cuda") else torch.float32
        _MODEL = Qwen3TTSModel.from_pretrained(VOICE_MODEL, device_map=device, dtype=dtype)
    return _MODEL


def _trim(samples, sr: int):
    """Drops the model's leading and trailing silence so gaps are even."""
    import numpy as np

    level = np.abs(samples)
    peak = float(level.max()) or 1.0
    active = np.flatnonzero(level > peak * 0.02)
    if active.size == 0:
        return samples
    pad = int(0.03 * sr)
    return samples[max(0, active[0] - pad) : min(len(samples), active[-1] + pad + 1)]


def voice_key() -> str:
    return f"{VOICE_MODEL}|{VOICE}|{LANGUAGE}|{VOICE_INSTRUCT}"


def _sentence_wav(sentence: str) -> Path:
    key = hashlib.sha256(f"{voice_key()}|{sentence}".encode()).hexdigest()[:16]
    out = CACHE / "tts" / f"{key}.wav"
    if out.exists() and out.stat().st_size > 2000:
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    import numpy as np
    import scipy.io.wavfile

    wavs, sr = _model().generate_custom_voice(
        text=sentence, language=LANGUAGE, speaker=VOICE, instruct=VOICE_INSTRUCT
    )
    samples = _trim(np.asarray(wavs[0], dtype=np.float32).reshape(-1), sr)
    rms = float(np.sqrt(np.mean(samples**2))) or 1e-4
    samples = np.clip(samples * (0.1 / rms), -0.95, 0.95)
    scipy.io.wavfile.write(str(out), sr, (samples * 32767).astype(np.int16))
    return out


def _stretched_wav(sentence: str, speed: float) -> Path:
    if abs(speed - 1.0) < 1e-3:
        return _sentence_wav(sentence)
    source = _sentence_wav(sentence)
    key = hashlib.sha256(f"{voice_key()}|{sentence}".encode()).hexdigest()[:16]
    out = CACHE / "tts" / f"{key}-{speed:.2f}.wav"
    if out.exists() and out.stat().st_size > 2000:
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    run([ffmpeg_bin(), "-y", "-loglevel", "error", "-i", str(source), "-filter:a", f"atempo={speed:.3f}", str(out)])
    return out


def tts(text: str, speed: float = 1.0) -> tuple[Path, list[dict]]:
    """Writes the narration as one WAV and returns sentence timings for the captions."""
    import numpy as np
    import scipy.io.wavfile

    sentences = split_sentences(text)
    key = hashlib.sha256(f"{voice_key()}|{' '.join(sentences)}|{speed:.2f}".encode()).hexdigest()[:16]
    out = CACHE / "tts" / f"{key}.wav"
    cues: list[dict] = []
    pieces = []
    rate = None
    cursor = 0.0
    for sentence in sentences:
        path = _stretched_wav(sentence, speed)
        sr, data = scipy.io.wavfile.read(str(path))
        rate = sr
        if pieces:
            pieces.append(np.zeros(int(GAP * sr), dtype=data.dtype))
            cursor += GAP
        pieces.append(data)
        length = len(data) / sr
        cues.append({"start": round(cursor, 3), "duration": round(length, 3), "text": sentence})
        cursor += length
    if out.exists() and out.stat().st_size > 2000:
        return out, cues
    out.parent.mkdir(parents=True, exist_ok=True)
    scipy.io.wavfile.write(str(out), rate, np.concatenate(pieces))
    return out, cues


def render_manim(cls: str, seconds: float, scenes_hash: str, refresh: bool) -> Path:
    out = CACHE / "manim" / f"{cls}-{seconds:.2f}-{scenes_hash}.mp4"
    if out.exists() and out.stat().st_size > 10_000 and not refresh:
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    media = Path(tempfile.mkdtemp(prefix=f"manim-{cls}-", dir=CACHE))
    env = dict(**__import__("os").environ, VIDEO_SCENE_SECONDS=f"{seconds:.2f}")
    try:
        run(
            [
                sys.executable,
                "-m",
                "manim",
                "-qm",
                "--disable_caching",
                "-o",
                "scene.mp4",
                "--media_dir",
                str(media),
                str(SCENES_PY),
                cls,
            ],
            env=env,
        )
        rendered = sorted(media.rglob("scene.mp4"))
        if not rendered:
            raise RuntimeError(f"Manim did not write {cls}.mp4")
        shutil.copy(rendered[0], out)
    finally:
        shutil.rmtree(media, ignore_errors=True)
    print(f"  rendered {cls} ({seconds:.1f}s)", flush=True)
    return out


def record_clip(name: str, record_hash: str, refresh: bool) -> Path:
    out = CACHE / "record" / f"{name}-{record_hash}.webm"
    if out.exists() and out.stat().st_size > 50_000 and not refresh:
        return out
    out.parent.mkdir(parents=True, exist_ok=True)
    from record import record_clip as _record

    t0 = time.time()
    _record(name, out)
    print(f"  recorded {name} ({time.time() - t0:.1f}s)", flush=True)
    return out


def conform(video: Path, audio: Path, seconds: float, offset: float, out: Path):
    """Makes one normalized 1280x720/30fps segment with the narration padded in."""
    out.parent.mkdir(parents=True, exist_ok=True)
    vf = (
        f"scale={WIDTH}:{HEIGHT}:force_original_aspect_ratio=increase,crop={WIDTH}:{HEIGHT},"
        f"fps={FPS},tpad=stop_mode=clone:stop_duration=90,trim=start={offset:.3f}:duration={seconds:.3f},"
        f"setpts=PTS-STARTPTS,format=yuv420p"
    )
    delay = int(round(LEAD * 1000))
    af = (
        "aresample=48000,highpass=f=65,"
        "acompressor=threshold=-20dB:ratio=2:attack=12:release=180:makeup=2,"
        "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,"
        f"adelay={delay}|{delay},apad"
    )
    run(
        [
            ffmpeg_bin(),
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(video),
            "-i",
            str(audio),
            "-filter_complex",
            f"[0:v]{vf}[v];[1:a]{af}[a]",
            "-map",
            "[v]",
            "-map",
            "[a]",
            "-t",
            f"{seconds:.3f}",
            "-r",
            str(FPS),
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "20",
            "-profile:v",
            "high",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-video_track_timescale",
            "30000",
            "-movflags",
            "+faststart",
            str(out),
        ]
    )


def write_vtt(project: str, timings: list[dict], out: Path):
    def stamp(t: float) -> str:
        ms = int(round(t * 1000))
        hours, ms = divmod(ms, 3_600_000)
        minutes, ms = divmod(ms, 60_000)
        seconds, ms = divmod(ms, 1000)
        return f"{hours:02d}:{minutes:02d}:{seconds:02d}.{ms:03d}"

    lines = ["WEBVTT", ""]
    for item in timings:
        base = item["start"] + LEAD
        for cue in item["cues"]:
            start = base + cue["start"]
            end = start + cue["duration"] + 0.15
            lines.append(f"{stamp(start)} --> {stamp(end)}")
            lines.append(cue["text"])
            lines.append("")
    out.write_text("\n".join(lines), encoding="utf-8")


def build_project(project: str, refresh: bool) -> dict:
    spec = SPECS[project]
    scenes = spec["scenes"]
    scenes_hash = file_hash(SCENES_PY)
    record_hash = file_hash(HERE / "record.py")
    build_dir = CACHE / "build" / project
    if refresh:
        shutil.rmtree(build_dir, ignore_errors=True)
    build_dir.mkdir(parents=True, exist_ok=True)

    print(f"\n== {spec['title']} ==", flush=True)

    # 1. Voiceover lines (cached per sentence, per voice).
    for scene in scenes:
        audio, cues = tts(scene["narration"], spec.get("speed", 1.0))
        scene["audio"] = audio
        scene["speech"] = probe_duration(audio)
        scene["duration"] = round(scene["speech"] + LEAD + TAIL, 3)
        scene["cues"] = cues

    # 2. Record app clips one at a time, then render Manim scenes in parallel.
    for scene in scenes:
        if scene["kind"] == "record":
            scene["source"] = record_clip(scene["clip"], record_hash, refresh)
    jobs = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for index, scene in enumerate(scenes):
            if scene["kind"] == "manim":
                jobs[index] = pool.submit(render_manim, scene["cls"], scene["duration"], scenes_hash, refresh)
        for index, future in jobs.items():
            scenes[index]["source"] = future.result()

    # 3. Normalize every scene to the same format and join the segments.
    segments = []
    timings = []
    cursor = 0.0
    for index, scene in enumerate(scenes):
        seg = build_dir / f"{index:02d}-{scene.get('cls', scene.get('clip'))}.mp4"
        offset = scene.get("offset", 0.0)
        conform(scene["source"], scene["audio"], scene["duration"], offset, seg)
        segments.append(seg)
        timings.append({"start": cursor, "duration": scene["duration"], "cues": scene["cues"]})
        cursor += scene["duration"]

    concat_list = build_dir / "concat.txt"
    concat_list.write_text("".join(f"file '{seg.as_posix()}'\n" for seg in segments), encoding="utf-8")
    mp4 = PUBLIC / f"{project}-promo.mp4"
    vtt = PUBLIC / f"{project}-promo.vtt"
    run(
        [
            ffmpeg_bin(),
            "-y",
            "-loglevel",
            "error",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_list),
            "-c",
            "copy",
            "-movflags",
            "+faststart",
            str(mp4),
        ]
    )
    write_vtt(project, timings, vtt)

    info = json.loads(
        run(
            [
                ffprobe_bin(),
                "-v",
                "error",
                "-show_entries",
                "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate",
                "-of",
                "json",
                str(mp4),
            ]
        )
    )
    duration = float(info["format"]["duration"])
    print(f"  wrote public/projects/{project}-promo.mp4 ({duration:.1f}s, {int(info['format']['size']) // 1024} KB)")
    print(f"  wrote public/projects/{project}-promo.vtt")
    for item, scene in zip(timings, scenes):
        name = scene.get("cls") or scene.get("clip")
        print(f"    {item['start']:6.1f}s  {item['duration']:5.1f}s  {name}")
    low, high = spec["target"]
    if not (low <= duration <= high):
        print(f"  warning: {duration:.1f}s is outside the {low}-{high}s target", flush=True)
    return {"project": project, "duration": duration, "size": int(info["format"]["size"]), "streams": info["streams"]}


def main():
    parser = argparse.ArgumentParser(description="Build Traceback and SignalDesk promo videos.")
    parser.add_argument("projects", nargs="*", choices=[*SPECS, []], default=[])
    parser.add_argument("--refresh", action="store_true", help="re-record app clips and re-render Manim scenes")
    args = parser.parse_args()
    projects = args.projects or list(SPECS)
    CACHE.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    results = [build_project(project, args.refresh) for project in projects]
    print("\nDone:")
    for result in results:
        print(f"  {result['project']}: {result['duration']:.1f}s, {result['size'] / 1_000_000:.1f} MB")


if __name__ == "__main__":
    main()
