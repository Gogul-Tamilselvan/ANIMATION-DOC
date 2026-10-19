/**
 * Re-encodes the master footage into scrub-ready web renditions.
 *
 * Why: the master is a vertical 4K HEVC file with the actual picture
 * letterboxed in the middle. HEVC won't decode in Firefox / most Chrome
 * builds, and long-GOP video seeks badly (every seek decodes from the last
 * keyframe). For scroll-scrubbing we want:
 *   - the active picture only (crop the letterbox)
 *   - H.264 High, yuv420p (plays everywhere)
 *   - a keyframe every 6 frames and NO B-frames → any frame is at most
 *     5 decodes away, so currentTime seeks land in a few ms
 *   - no audio track, faststart
 *
 * Usage: npm run media  (requires ffmpeg on PATH)
 */
import { spawnSync } from "node:child_process";

const SRC = "Paradise .MP4";
const CROP = "crop=2160:1388:0:1226"; // detected with ffmpeg cropdetect

const renditions = [
  { out: "public/media/paradise-1920.mp4", width: 1920, crf: 22 },
  { out: "public/media/paradise-1280.mp4", width: 1280, crf: 23 },
];

for (const r of renditions) {
  const args = [
    "-v", "error", "-y", "-i", SRC, "-an",
    "-vf", `${CROP},fps=30,scale=${r.width}:-2:flags=lanczos,format=yuv420p`,
    "-c:v", "libx264", "-profile:v", "high", "-preset", "slow",
    "-crf", String(r.crf), "-g", "6", "-keyint_min", "6",
    "-sc_threshold", "0", "-bf", "0", "-movflags", "+faststart",
    r.out,
  ];
  console.log("→", r.out);
  const res = spawnSync("ffmpeg", args, { stdio: "inherit" });
  if (res.status !== 0) process.exit(res.status ?? 1);
}
