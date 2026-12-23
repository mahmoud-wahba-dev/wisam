#!/usr/bin/env node
/**
 * Downloads short clips from the association's YouTube channel and encodes
 * them as muted, seamlessly-looping MP4s for the scrolling wall on
 * /media-center/videos.
 *
 *   npm run build-video-loops
 *
 * Requirements: yt-dlp and ffmpeg on PATH.
 * Run locally only — Vercel has neither. The outputs
 * (public/videos/wall/ and src/data/videoLoops.json) are committed.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from "fs";
import { execFileSync } from "child_process";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const VIDEOS_JSON = resolve(ROOT, "src/data/youtubeVideos.json");
const OUT_DIR = resolve(ROOT, "public/videos/wall");
const SRC_DIR = resolve(ROOT, "../wissam-originals/videos");
const LOOPS_JSON = resolve(ROOT, "src/data/videoLoops.json");

const COUNT = 32;
const OUT_SEC = 6; // final loop length
const FADE_SEC = 1; // crossfade at the loop seam
const TRIM_SEC = OUT_SEC + FADE_SEC; // 7 s needed from source
const W = 320;
const H = 480;
const FPS = 24;

// Per-video start-time overrides (seconds). Default: 35 % of the video's
// duration, which usually lands past the intro title card.
const START_AT = {
  // "someId": 10,
};

// -------------------------------------------------------------------------

const videos = JSON.parse(readFileSync(VIDEOS_JSON, "utf8"));
// Take more candidates than needed so unavailable videos can be skipped.
const candidates = videos.filter((v) => !v.short);

if (candidates.length === 0) {
  console.error("No non-short videos found in youtubeVideos.json.");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(SRC_DIR, { recursive: true });

const exec = (cmd, args) => {
  const preview = `${cmd} ${args.join(" ")}`;
  console.log(`  $ ${preview.length > 220 ? preview.slice(0, 217) + "…" : preview}`);
  return execFileSync(cmd, args, {
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 50 * 1024 * 1024,
  })
    .toString()
    .trim();
};

console.log(`Building ${COUNT} video-wall loops …\n`);

const results = [];
let totalKB = 0;
let ci = 0; // candidate index

while (results.length < COUNT && ci < candidates.length) {
  const video = candidates[ci++];
  const { id, title, durationSec } = video;
  console.log(`\n── [${id}] ${title}  (${durationSec} s)`);

  const srcPath = resolve(SRC_DIR, `${id}.mp4`);
  const outMp4 = resolve(OUT_DIR, `${id}.mp4`);
  const outWebp = resolve(OUT_DIR, `${id}.webp`);

  // 1 ─ Download full video at ≤360 p (cached across runs) ────────────────
  //     We only need a few seconds, but --download-sections delegates
  //     seeking to ffmpeg which sometimes gets 403'd by YouTube's CDN.
  //     Downloading the whole file at 360 p avoids this and is small
  //     (typically 5–15 MB).  Trimming happens in step 2.
  if (!existsSync(srcPath)) {
    console.log("  ↓ Downloading …");
    try {
      exec("yt-dlp", [
        "-f",
        "bv[height<=360][ext=mp4]/bv[height<=360]/bv",
        "--remux-video",
        "mp4",
        "--no-warnings",
        "-o",
        srcPath,
        "--",
        id,
      ]);
    } catch {
      console.log("  ⚠ Unavailable — skipping");
      continue;
    }
  } else {
    console.log("  ✓ Source cached");
  }

  // Pick a start time: override > 35 % of duration > 0.
  let seekSec = START_AT[id] ?? Math.max(0, Math.floor(durationSec * 0.35));
  if (seekSec + TRIM_SEC > durationSec) seekSec = Math.max(0, durationSec - TRIM_SEC);

  // 2 ─ Encode: scale → centre-crop 320×480 → crossfade-loop → H.264 ────
  //
  //  source ─┬─ trim 0–7 s ─ split ─┬─ trim 0–6 s   [main]  ─┐
  //          │                       └─ trim 0–1 s   [head]  ─┤─ xfade → 6 s output
  //          │                                                  │
  //  At second 5 the picture starts fading into second 0,       │
  //  so the last frame ≈ the first frame → seamless loop.       │

  const filter = [
    `[0:v]fps=${FPS},scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},setsar=1,trim=0:${TRIM_SEC},setpts=PTS-STARTPTS,split=2[clip][forhead]`,
    `[clip]trim=0:${OUT_SEC},setpts=PTS-STARTPTS[main]`,
    `[forhead]trim=0:${FADE_SEC},setpts=PTS-STARTPTS[head]`,
    `[main][head]xfade=transition=fade:duration=${FADE_SEC}:offset=${OUT_SEC - FADE_SEC}[out]`,
  ].join(";");

  console.log(`  ⚙ Encoding (seek ${seekSec} s) …`);
  exec("ffmpeg", [
    "-y",
    "-ss",
    String(seekSec),
    "-i",
    srcPath,
    "-filter_complex",
    filter,
    "-map",
    "[out]",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "28",
    "-pix_fmt",
    "yuv420p",
    "-an",
    "-movflags",
    "+faststart",
    outMp4,
  ]);

  // 3 ─ WebP poster (first frame) ────────────────────────────────────────
  console.log("  🖼 Poster …");
  exec("ffmpeg", ["-y", "-i", outMp4, "-frames:v", "1", outWebp]);

  const kb = Math.round(statSync(outMp4).size / 1024);
  totalKB += kb;
  console.log(`  ✓ ${kb} KB\n`);

  results.push({ id, title });
}

writeFileSync(LOOPS_JSON, JSON.stringify(results, null, 2) + "\n");
console.log(`\n✅ ${results.length} loops  (${Math.round(totalKB / 1024 * 10) / 10} MB total)`);
console.log(`   clips   → ${OUT_DIR}`);
console.log(`   manifest → ${LOOPS_JSON}`);
