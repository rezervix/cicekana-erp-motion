#!/usr/bin/env python3
"""Kaggle-hosted Remotion renderer for Sunum ERP. No local computer required."""
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path("/kaggle/working")
REPO = ROOT / "cicekana-erp-motion"
OUT = ROOT / "out"
KERNEL_DIR = Path(__file__).resolve().parent
REQUEST_FILE = KERNEL_DIR / "render-request.json"
TOTAL_FRAMES = 50979
FPS = 30
COMPOSITION = "SunumERPGenelYouTube"
CHUNKS = [
    ("01", 0, 8495),
    ("02", 8496, 16992),
    ("03", 16993, 25488),
    ("04", 25489, 33985),
    ("05", 33986, 42481),
    ("06", 42482, 50978),
]

def run(command, cwd=None, env=None):
    print("\n>>> " + " ".join(str(x) for x in command), flush=True)
    subprocess.run(command, cwd=str(cwd) if cwd else None, env=env, check=True)

def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

def main():
    started = time.time()
    request = {}
    if REQUEST_FILE.exists():
        request = json.loads(REQUEST_FILE.read_text(encoding="utf-8"))
    request_id = str(request.get("request_id", "manual-kaggle-run"))
    git_sha = str(request.get("git_sha", "main-latest"))

    print("SUNUM ERP CLOUD RENDER", flush=True)
    print("Request:", request_id, "Source:", git_sha, flush=True)
    print("CPU cores:", os.cpu_count(), flush=True)
    print("Disk free GB:", round(shutil.disk_usage(str(ROOT)).free / (1024**3), 2), flush=True)

    if REPO.exists():
        shutil.rmtree(REPO)
    run(["git", "clone", "--depth", "1", "https://github.com/rezervix/cicekana-erp-motion.git", str(REPO)])
    run(["git", "rev-parse", "HEAD"], cwd=REPO)
    node = shutil.which("node")
    npm = shutil.which("npm")
    if not node or not npm:
        raise RuntimeError("Node.js and npm must be available in the Kaggle image.")
    run([node, "--version"])
    run([npm, "--version"])
    run([npm, "ci", "--no-audit", "--no-fund"], cwd=REPO)
    run([npm, "exec", "--", "remotion", "browser", "ensure"], cwd=REPO)

    OUT.mkdir(parents=True, exist_ok=True)
    ffmpeg = shutil.which("ffmpeg")
    ffprobe = shutil.which("ffprobe")
    if not ffmpeg or not ffprobe:
        raise RuntimeError("FFmpeg/FFprobe is missing from the Kaggle image.")

    concurrency = max(1, min(3, (os.cpu_count() or 2) - 1))
    parts_dir = OUT / "parts"
    parts_dir.mkdir(exist_ok=True)
    concat_file = OUT / "concat-list.txt"
    if concat_file.exists():
        concat_file.unlink()

    # A short real render confirms Chromium, Remotion and the composition before the long job.
    benchmark_file = OUT / "benchmark.mp4"
    benchmark_start = time.time()
    run([
        npm, "exec", "--", "remotion", "render", "src/index.ts", COMPOSITION,
        str(benchmark_file), "--frames=12000-12149", "--codec=h264", "--crf=18",
        "--pixel-format=yuv420p", f"--concurrency={concurrency}",
        "--disallow-parallel-encoding"
    ], cwd=REPO)
    benchmark_seconds = time.time() - benchmark_start
    if not benchmark_file.exists() or benchmark_file.stat().st_size < 1000:
        raise RuntimeError("Remotion benchmark did not produce a valid MP4.")
    benchmark_file.unlink()
    estimated_seconds = (TOTAL_FRAMES / 150.0) * benchmark_seconds
    print("Benchmark seconds:", round(benchmark_seconds, 1),
          "rough full-render estimate hours:", round(estimated_seconds / 3600, 2),
          flush=True)
    if shutil.disk_usage(str(ROOT)).free < 5 * 1024**3:
        raise RuntimeError("Less than 5 GB of free disk remains before rendering.")

    for label, first, last in CHUNKS:
        part = parts_dir / f"SunumERPGenel-part-{label}.mp4"
        if part.exists():
            part.unlink()
        print(f"\n=== RENDER CHUNK {label}: {first}-{last} ===", flush=True)
        run([
            npm, "exec", "--", "remotion", "render", "src/index.ts", COMPOSITION,
            str(part), f"--frames={first}-{last}", "--codec=h264", "--crf=18",
            "--pixel-format=yuv420p", f"--concurrency={concurrency}",
            "--disallow-parallel-encoding"
        ], cwd=REPO)
        if not part.exists() or part.stat().st_size < 1000:
            raise RuntimeError(f"Chunk {label} is missing or invalid.")
        with concat_file.open("a", encoding="utf-8") as f:
            f.write(f"file '{part.as_posix()}'\n")
        print("Chunk", label, "bytes:", part.stat().st_size,
              "elapsed hours:", round((time.time() - started) / 3600, 2), flush=True)

    final_file = ROOT / "SunumERPGenel-Full.mp4"
    if final_file.exists():
        final_file.unlink()
    run([ffmpeg, "-hide_banner", "-y", "-f", "concat", "-safe", "0",
         "-i", str(concat_file), "-c", "copy", "-movflags", "+faststart",
         str(final_file)])
    probe = subprocess.check_output([
        ffprobe, "-v", "error", "-count_frames", "-select_streams", "v:0",
        "-show_entries", "stream=codec_name,width,height,r_frame_rate,nb_read_frames",
        "-show_entries", "format=duration,size", "-of", "json", str(final_file)
    ], text=True)
    media = json.loads(probe)
    stream = media["streams"][0]
    frames = int(stream.get("nb_read_frames", 0))
    if frames != TOTAL_FRAMES:
        raise RuntimeError(f"Frame count mismatch: expected {TOTAL_FRAMES}, got {frames}.")
    if stream.get("width") != 1920 or stream.get("height") != 1080:
        raise RuntimeError("Final video resolution is not 1920x1080.")
    manifest = {
        "status": "complete",
        "request_id": request_id,
        "source_commit": git_sha,
        "composition": COMPOSITION,
        "frames": frames,
        "fps": FPS,
        "resolution": "1920x1080",
        "codec": stream.get("codec_name"),
        "duration_seconds": float(media["format"]["duration"]),
        "bytes": int(media["format"]["size"]),
        "render_seconds": round(time.time() - started, 2),
        "benchmark_seconds_per_150_frames": round(benchmark_seconds, 2),
        "created_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "file": final_file.name,
    }
    write_json(ROOT / "render-manifest.json", manifest)
    shutil.rmtree(parts_dir, ignore_errors=True)
    concat_file.unlink(missing_ok=True)
    print("\nRENDER COMPLETE", json.dumps(manifest, indent=2), flush=True)

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        OUT.mkdir(parents=True, exist_ok=True)
        write_json(ROOT / "render-error.json", {
            "status": "error", "error": str(exc),
            "created_at_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        })
        raise
