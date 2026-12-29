// Re-encodes a Remotion render to standard-range yuv420p H.264 with faststart,
// so LinkedIn, X and Reddit show the colors as rendered and start playback quickly.
// Usage: node finalize.mjs out/raw.mp4 out/final.mp4
import { execFileSync } from "node:child_process";
import { renameSync, existsSync, unlinkSync } from "node:fs";
const [src, dst] = process.argv.slice(2);
const args = ["remotion", "ffmpeg", "-y", "-i", src, "-vf", "scale=in_range=full:out_range=tv,format=yuv420p",
  "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-profile:v", "high", "-color_range", "tv",
  "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", "-an", dst];
execFileSync("npx", args, { stdio: "inherit", shell: true });
if (existsSync(dst)) unlinkSync(src);
