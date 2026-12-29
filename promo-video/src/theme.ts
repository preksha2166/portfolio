import { Easing, interpolate, useVideoConfig } from "remotion";
import { loadFont as loadGeist } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";

export const sans = loadGeist("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] }).fontFamily;
export const mono = loadMono("normal", { weights: ["400", "500"], subsets: ["latin"] }).fontFamily;
export const serif = loadSerif("italic", { weights: ["400"], subsets: ["latin"] }).fontFamily;

/** Same tokens as the portfolio's globals.css */
export const C = {
  bg: "#07070c",
  bg2: "#0c0c14",
  fg: "#eeeef3",
  fg2: "#c4c4d2",
  muted: "#8d8da3",
  border: "rgba(255,255,255,0.085)",
  borderStrong: "rgba(255,255,255,0.16)",
  surface: "rgba(255,255,255,0.035)",
  surface2: "rgba(255,255,255,0.06)",
  a1: "#fb7185",
  a2: "#a78bfa",
  a3: "#22d3ee",
  a4: "#fbbf24",
  good: "#34d399",
};
export const GRAD = `linear-gradient(110deg, ${C.a1} 0%, ${C.a2} 50%, ${C.a3} 100%)`;

export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 over [start, start+dur] with the site's expo-out ease */
export const enter = (f: number, start: number, dur = 20, e = ease) =>
  interpolate(f, [start, start + dur], [0, 1], { ...clamp, easing: e });

export const lerp = (f: number, input: number[], output: number[], e = easeInOut) =>
  interpolate(f, input, output, { ...clamp, easing: e });

/** Layout helper: portrait (4:5 / 9:16) vs landscape (16:9) */
export const useL = () => {
  const { width, height, fps, durationInFrames } = useVideoConfig();
  const portrait = height > width;
  const square = height === width;
  return { width, height, fps, durationInFrames, portrait, square, p: <T,>(port: T, land: T) => (portrait || square ? port : land) };
};
