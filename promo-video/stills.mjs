// Renders review stills: one late frame per scene (or the frames passed on the command line).
// Usage: node stills.mjs Landscape [frame ...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { webpackOverride } from "./webpack-override.mjs";

const id = process.argv[2] ?? "Landscape";
let frames = process.argv.slice(3).map(Number);

if (!frames.length) {
  const d = [110, 160, 140, 160, 72, 210, 135, 140, 120, 140, 110, 120, 160, 62, 62, 62, 62, 62, 62, 62, 100, 160, 120, 200];
  const td = d.map((_, i) => (i === 0 ? 0 : i >= 14 && i <= 19 ? 12 : 16));
  let start = 0;
  frames = d.map((dur, i) => {
    if (i > 0) start += d[i - 1] - td[i];
    return start + Math.round(dur * 0.72);
  });
}

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), webpackOverride });
const composition = await selectComposition({ serveUrl, id });
mkdirSync("out/stills", { recursive: true });
for (const frame of frames) {
  const output = `out/stills/${id}-${String(frame).padStart(4, "0")}.jpg`;
  await renderStill({ serveUrl, composition, frame, output, imageFormat: "jpeg", jpegQuality: 85 });
  console.log(output);
}
