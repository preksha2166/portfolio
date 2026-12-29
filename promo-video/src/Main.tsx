import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { Background, Finish } from "./components/Background";
import { AboutStats, Chapter, Hook, Intro, SiteReveal } from "./scenes/Opening";
import { FeatAsk, FeatContent, FeatLive, FeatMobile, FeatPages, FeatPalette, FeatSkills, FeatTheme } from "./scenes/Features";
import { FullScroll, Hackathons, Motto, Outro, PROJECTS, ProjectCard } from "./scenes/Closing";
import { GRAD, easeInOut, mono } from "./theme";

/* ── Transitions ───────────────────────────────────── */
type NoProps = Record<string, never>;

const ZoomBlur: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const s: React.CSSProperties =
    presentationDirection === "entering"
      ? { opacity: p, transform: `scale(${0.94 + 0.06 * p})`, filter: `blur(${(1 - p) * 14}px)` }
      : { opacity: 1 - p, transform: `scale(${1 + 0.1 * p})`, filter: `blur(${p * 14}px)` };
  return <AbsoluteFill style={s}>{children}</AbsoluteFill>;
};
const zoomBlur = (): TransitionPresentation<NoProps> => ({ component: ZoomBlur, props: {} });

const Whip: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress: p }) => {
  const { width } = useVideoConfig();
  const s: React.CSSProperties =
    presentationDirection === "entering"
      ? { opacity: p, transform: `translateX(${(1 - p) * width * 0.35}px)`, filter: `blur(${(1 - p) * 18}px)` }
      : { opacity: 1 - p, transform: `translateX(${-p * width * 0.35}px)`, filter: `blur(${p * 18}px)` };
  return <AbsoluteFill style={s}>{children}</AbsoluteFill>;
};
const whip = (): TransitionPresentation<NoProps> => ({ component: Whip, props: {} });

/* ── Timeline ──────────────────────────────────────── */
type Step = { d: number; el: React.ReactNode; t?: "zoom" | "whip"; td?: number };

const STEPS: Step[] = [
  { d: 110, el: <Hook /> },
  { d: 160, el: <Intro /> },
  { d: 140, el: <SiteReveal /> },
  { d: 160, el: <AboutStats /> },
  { d: 72, el: <Chapter /> },
  { d: 210, el: <FeatAsk /> },
  { d: 135, el: <FeatPalette /> },
  { d: 140, el: <FeatLive /> },
  { d: 120, el: <FeatSkills /> },
  { d: 140, el: <FeatPages /> },
  { d: 110, el: <FeatTheme /> },
  { d: 120, el: <FeatMobile /> },
  { d: 160, el: <FeatContent /> },
  ...PROJECTS.map((p, i): Step => ({ d: 62, el: <ProjectCard p={p} />, t: i === 0 ? "zoom" : "whip", td: i === 0 ? 16 : 12 })),
  { d: 100, el: <Motto /> },
  { d: 160, el: <Hackathons /> },
  { d: 120, el: <FullScroll /> },
  { d: 200, el: <Outro /> },
];
const TD = 16;
const tdOf = (s: Step) => s.td ?? TD;

export const DURATION = STEPS.reduce((a, s) => a + s.d, 0) - STEPS.slice(1).reduce((a, s) => a + tdOf(s), 0);

/** Thin gradient progress bar + URL watermark (helps when the clip gets reshared) */
const Chrome: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames, width } = useVideoConfig();
  const show = interpolate(f, [100, 130, durationInFrames - 230, durationInFrames - 200], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 0, left: 0, height: 4, width: (f / durationInFrames) * width, background: GRAD, opacity: 0.9 }} />
      <div style={{ position: "absolute", right: 40, bottom: 32, fontFamily: mono, fontSize: 20, color: "rgba(238,238,243,0.45)", letterSpacing: "0.04em", opacity: show }}>
        prekshadewoolkar.vercel.app
      </div>
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <TransitionSeries>
        {STEPS.flatMap((s, i) => {
          const seq = (
            <TransitionSeries.Sequence key={`s${i}`} durationInFrames={s.d}>
              {s.el}
            </TransitionSeries.Sequence>
          );
          if (i === 0) return [seq];
          return [
            <TransitionSeries.Transition
              key={`t${i}`}
              presentation={s.t === "whip" ? whip() : zoomBlur()}
              timing={linearTiming({ durationInFrames: tdOf(s), easing: easeInOut })}
            />,
            seq,
          ];
        })}
      </TransitionSeries>
      <Chrome />
      <Finish />
    </AbsoluteFill>
  );
};
