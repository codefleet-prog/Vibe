#!/usr/bin/env python3
"""Build the frame sequences the homepage phone scrubs through as you scroll.

Source: the ad's simulator recordings in ad/capture/raw (1320 x 2868, recorded
2026-10-30 in the current app look; only on the release machine). Each
sequence is a list of steps cut from one recording:

    ("still", t, n)        the frame at t, for n steps of scroll
    ("clip", a, b, pace)   a..b of the recording, over (b - a) * pace steps
    ("hold", n)            the last frame again for n steps

A step is a unit of scroll; each is cut into SUB sub-steps, and a clip gets
one frame per sub-step (it is resampled at pace * SUB fps). At SUB = 4 a
pace-15 clip plays at 60 fps of the recording, so app animations scrub as
smoothly as they ran on the phone; the pace only sets how much scroll the
clip takes.

Writes public/assets/seq/<name>/<NNN>.webp (600 x 1304) and
app/components/home/sequences.json, which maps scroll progress to frames:
`map[i]` is the frame shown at sub-step i, so holds cost no extra files.

The recorder only writes a frame when the screen changes, so every clip is
resampled from t=0 at a constant rate before its window is cut (seeking the
input would mislabel frames). Identical neighbouring frames are stored once.

nginx caches /assets/ for 30 days: when a sequence changes, rename its folder
here (e.g. map -> map2) so returning visitors fetch the new frames.

    python3 scripts/gen-sequences.py ../ad/capture/raw
Needs ffmpeg and cwebp on PATH. Not part of `npm run build`; commit the output.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile

WIDTH, HEIGHT = 600, 1304
QUALITY = 72
# Sub-steps per step: a pace-15 clip is cut at 15 * SUB fps.
SUB = 4

SEQUENCES = {
    # Find the night: tonight's map -> zoom into the cluster -> tap Toldi Klub.
    "map": ("map.mov", [
        ("still", 15.3, 3),
        ("clip", 15.86, 16.6, 15),
        ("hold", 16),
        ("clip", 26.66, 27.2, 15),
        ("hold", 6),
    ]),
    # Know the running order: Kassa Rév -> I'm going -> lineup -> timetable, two rooms, now playing.
    "event": ("event.mov", [
        ("still", 2.2, 4),
        ("clip", 10.2, 10.75, 15),
        ("hold", 5),
        ("clip", 11.55, 14.5, 10),
        ("hold", 8),
        ("clip", 15.75, 16.2, 15),
        ("hold", 3),
        ("clip", 16.9, 18.45, 10),
        ("hold", 8),
    ]),
    # Walk straight in: tonight's ticket -> its QR -> the second ticket.
    "wallet": ("wallet.mov", [
        ("still", 17.4, 3),
        ("clip", 19.55, 20.35, 15),
        ("hold", 12),
        ("clip", 21.5, 22.45, 15),
        ("hold", 4),
    ]),
    # Rate the night: five stars -> four vibe tags -> three sets.
    "rate": ("rate.mov", [
        ("still", 8.5, 3),
        ("clip", 9.0, 9.5, 15),
        ("hold", 5),
        ("clip", 10.65, 11.15, 15),
        ("hold", 2),
        ("clip", 11.6, 12.35, 15),
        ("clip", 12.6, 13.05, 15),
        ("clip", 13.8, 14.2, 15),
        ("clip", 14.95, 15.35, 15),
        ("clip", 16.05, 16.45, 15),
        ("hold", 4),
        ("clip", 17.85, 18.35, 15),
        ("hold", 3),
        ("clip", 19.6, 20.0, 15),
        ("clip", 20.8, 21.25, 15),
        ("clip", 22.0, 22.45, 15),
        ("hold", 6),
    ]),
    # Follow who you came for: Kobosil -> Follow -> tour dates.
    "artist": ("artist.mov", [
        ("still", 3.0, 4),
        ("clip", 10.45, 10.95, 15),
        ("hold", 8),
        ("clip", 11.85, 12.85, 15),
        ("hold", 5),
    ]),
}


def extract(src, a, b, fps, out_dir):
    """Frames from a..b of `src`, resampled at `fps` from t=0, as PNGs in out_dir."""
    os.makedirs(out_dir)
    subprocess.run([
        "ffmpeg", "-v", "error", "-i", src, "-vf",
        f"fps={fps}:start_time=0,trim=start={a}:end={b},scale={WIDTH}:{HEIGHT}:flags=lanczos",
        "-fps_mode", "passthrough", os.path.join(out_dir, "f%04d.png"),
    ], check=True)
    return sorted(os.path.join(out_dir, f) for f in os.listdir(out_dir))


def build(name, src, steps, raw, out_root, tmp):
    out = os.path.join(out_root, name)
    shutil.rmtree(out, ignore_errors=True)
    os.makedirs(out)
    frames, step_map, last_hash = [], [], None

    def add(png):
        nonlocal last_hash
        digest = hashlib.md5(open(png, "rb").read()).hexdigest()
        if digest != last_hash:
            frames.append(png)
            last_hash = digest
        step_map.append(len(frames) - 1)

    for i, step in enumerate(steps):
        kind = step[0]
        if kind == "still":
            _, t, n = step
            png = extract(os.path.join(raw, src), t, t + 0.07, 15, os.path.join(tmp, f"{name}-{i}"))[0]
            for _ in range(n * SUB):
                add(png)
        elif kind == "clip":
            _, a, b, pace = step
            for png in extract(os.path.join(raw, src), a, b, pace * SUB, os.path.join(tmp, f"{name}-{i}")):
                add(png)
        elif kind == "hold":
            step_map.extend([step_map[-1]] * (step[1] * SUB))

    for index, png in enumerate(frames):
        subprocess.run(["cwebp", "-quiet", "-q", str(QUALITY), "-m", "6", "-sharp_yuv", png,
                        "-o", os.path.join(out, f"{index:03d}.webp")], check=True)
    size = sum(os.path.getsize(os.path.join(out, f)) for f in os.listdir(out))
    print(f"seq/{name}: {len(frames)} frames, {len(step_map)} sub-steps, {size // 1024} KB")
    return {"frames": len(frames), "map": step_map}


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    raw = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "..", "..", "ad", "capture", "raw")
    out_root = os.path.join(here, "..", "public", "assets", "seq")
    manifest_path = os.path.join(here, "..", "app", "components", "home", "sequences.json")
    tmp = tempfile.mkdtemp()
    try:
        manifest = {name: build(name, src, steps, raw, out_root, tmp) for name, (src, steps) in SEQUENCES.items()}
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    with open(manifest_path, "w") as f:
        json.dump(manifest, f, separators=(",", ":"))
        f.write("\n")
    print(os.path.relpath(manifest_path))


if __name__ == "__main__":
    main()
