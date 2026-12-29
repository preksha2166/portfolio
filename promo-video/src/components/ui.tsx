import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { C, GRAD, enter, mono, sans, serif } from "../theme";

/** "01 ─── ASK MY PORTFOLIO" — same eyebrow as the site's section headings */
export const Kicker: React.FC<{ index?: string; label: string; delay?: number; size?: number; center?: boolean }> = ({
  index,
  label,
  delay = 0,
  size = 22,
  center,
}) => {
  const f = useCurrentFrame();
  const t = enter(f, delay, 24);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: size * 0.8,
        justifyContent: center ? "center" : "flex-start",
        fontFamily: mono,
        fontSize: size,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: C.muted,
        opacity: t,
        transform: `translateY(${(1 - t) * 14}px)`,
      }}
    >
      {index && <span style={{ color: C.a2, letterSpacing: "0.05em" }}>{index}</span>}
      {index && <span style={{ width: 70 * t, height: 1, background: C.borderStrong }} />}
      <span>{label}</span>
    </div>
  );
};

export type Part = { t: string; accent?: boolean; br?: boolean };

/** Headline with a word-by-word rise + de-blur. Accent words use the serif italic gradient like the site. */
export const Headline: React.FC<{
  parts: Part[];
  size: number;
  delay?: number;
  stagger?: number;
  center?: boolean;
  out?: number; // frame to start exiting
  weight?: number;
  maxWidth?: number;
}> = ({ parts, size, delay = 0, stagger = 3, center, out, weight = 600, maxWidth }) => {
  const f = useCurrentFrame();
  let w = 0;
  const outT = out === undefined ? 0 : enter(f, out, 16);
  return (
    <div
      style={{
        fontFamily: sans,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.04,
        letterSpacing: "-0.035em",
        color: C.fg,
        textAlign: center ? "center" : "left",
        maxWidth,
        opacity: 1 - outT,
        transform: `translateY(${-outT * 30}px)`,
        filter: outT > 0 ? `blur(${outT * 10}px)` : undefined,
      }}
    >
      {parts.map((p, pi) => (
        <React.Fragment key={pi}>
          {p.br ? <br /> : pi > 0 ? <span> </span> : null}
          {p.t.split(/(\s+)/).map((word, wi) => {
            if (/^\s+$/.test(word)) return <span key={wi}>{word}</span>;
            if (!word) return null;
            const t = enter(f, delay + w++ * stagger, 22);
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  opacity: t,
                  transform: `translateY(${(1 - t) * 0.5}em)`,
                  filter: t < 1 ? `blur(${(1 - t) * 12}px)` : undefined,
                  ...(p.accent
                    ? {
                        fontFamily: serif,
                        fontStyle: "italic",
                        fontWeight: 400,
                        letterSpacing: "-0.01em",
                        backgroundImage: GRAD,
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                        paddingRight: "0.08em",
                        paddingBottom: "0.06em",
                      }
                    : {}),
                }}
              >
                {word}
              </span>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

export const Sub: React.FC<{ children: React.ReactNode; size: number; delay?: number; center?: boolean; maxWidth?: number }> = ({
  children,
  size,
  delay = 0,
  center,
  maxWidth,
}) => {
  const f = useCurrentFrame();
  const t = enter(f, delay, 26);
  return (
    <div
      style={{
        fontFamily: sans,
        fontSize: size,
        lineHeight: 1.5,
        color: C.muted,
        textAlign: center ? "center" : "left",
        maxWidth,
        opacity: t,
        transform: `translateY(${(1 - t) * 18}px)`,
        textWrap: "pretty",
      }}
    >
      {children}
    </div>
  );
};

export const GradText: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <span style={{ backgroundImage: GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", ...style }}>{children}</span>
);

export const Pill: React.FC<{ children: React.ReactNode; size?: number; dot?: string; style?: React.CSSProperties }> = ({ children, size = 22, dot, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.55,
      padding: `${size * 0.5}px ${size * 0.95}px`,
      borderRadius: 999,
      border: `1px solid ${C.borderStrong}`,
      background: "rgba(16,16,26,0.72)",
      backdropFilter: "blur(10px)",
      fontFamily: sans,
      fontSize: size,
      color: C.fg2,
      whiteSpace: "nowrap",
      boxShadow: "0 10px 30px -10px rgba(0,0,0,0.6)",
      ...style,
    }}
  >
    {dot && <span style={{ width: size * 0.4, height: size * 0.4, borderRadius: 99, background: dot, boxShadow: `0 0 ${size * 0.6}px ${dot}` }} />}
    {children}
  </div>
);

/** Pop-in wrapper (scale + rise + fade) */
export const Pop: React.FC<{ delay: number; children: React.ReactNode; style?: React.CSSProperties; dur?: number; from?: number }> = ({
  delay,
  children,
  style,
  dur = 22,
  from = 0.85,
}) => {
  const f = useCurrentFrame();
  const t = enter(f, delay, dur);
  return <div style={{ opacity: t, transform: `translateY(${(1 - t) * 24}px) scale(${from + (1 - from) * t})`, ...style }}>{children}</div>;
};

/** macOS-style browser window with a real screenshot inside. `scroll` is in image pixels at the rendered width. */
export const BrowserFrame: React.FC<{
  src: string;
  width: number;
  height: number;
  url?: string;
  scroll?: number;
  zoom?: number;
  origin?: string;
  glow?: boolean;
  children?: React.ReactNode;
  imgStyle?: React.CSSProperties;
  src2?: string;
  mix?: number;
  clip2?: string;
}> = ({ src, width, height, url = "prekshadewoolkar.vercel.app", scroll = 0, zoom = 1, origin = "50% 0%", glow = true, children, imgStyle, src2, mix = 1, clip2 }) => {
  const bar = Math.round(width * 0.03);
  return (
    <div style={{ position: "relative", width, height }}>
      {glow && (
        <div
          style={{
            position: "absolute",
            inset: -2,
            borderRadius: 22,
            background: GRAD,
            opacity: 0.55,
            filter: "blur(40px)",
            transform: "translateY(20px) scale(0.96)",
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: width * 0.012,
          overflow: "hidden",
          background: C.bg2,
          border: `1px solid ${C.borderStrong}`,
          boxShadow: "0 50px 120px -30px rgba(0,0,0,0.85)",
        }}
      >
        <div
          style={{
            height: bar,
            display: "flex",
            alignItems: "center",
            gap: bar * 0.22,
            padding: `0 ${bar * 0.45}px`,
            background: "#12121c",
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} style={{ width: bar * 0.26, height: bar * 0.26, borderRadius: 99, background: c, opacity: 0.85 }} />
          ))}
          <div
            style={{
              margin: "0 auto",
              padding: `${bar * 0.1}px ${bar * 0.6}px`,
              borderRadius: 8,
              background: "rgba(255,255,255,0.05)",
              fontFamily: mono,
              fontSize: bar * 0.36,
              color: C.muted,
              display: "flex",
              alignItems: "center",
              gap: bar * 0.2,
            }}
          >
            <svg width={bar * 0.3} height={bar * 0.3} viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2.5">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            {url}
          </div>
          <span style={{ width: bar * 1.2 }} />
        </div>
        <div style={{ position: "relative", height: height - bar, overflow: "hidden" }}>
          <div style={{ position: "relative", transform: `scale(${zoom})`, transformOrigin: origin, width: "100%", height: "100%" }}>
            <Img src={staticFile(src)} style={{ width: "100%", display: "block", transform: `translateY(${-scroll}px)`, ...imgStyle }} />
            {src2 && (
              <Img
                src={staticFile(src2)}
                style={{ position: "absolute", top: 0, left: 0, width: "100%", display: "block", transform: `translateY(${-scroll}px)`, opacity: mix, clipPath: clip2, ...imgStyle }}
              />
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export const Phone: React.FC<{ src: string; width: number; scroll?: number }> = ({ src, width, scroll = 0 }) => {
  const h = width * 2.06;
  const b = width * 0.035;
  return (
    <div
      style={{
        width,
        height: h,
        borderRadius: width * 0.16,
        padding: b,
        background: "linear-gradient(160deg, #2a2a36, #0d0d14)",
        boxShadow: `0 0 0 1px ${C.borderStrong}, 0 60px 120px -30px rgba(0,0,0,0.9), 0 0 80px -20px rgba(167,139,250,0.45)`,
        position: "relative",
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: width * 0.13, overflow: "hidden", position: "relative", background: C.bg }}>
        <Img src={staticFile(src)} style={{ width: "100%", display: "block", transform: `translateY(${-scroll}px)` }} />
        <div
          style={{
            position: "absolute",
            top: width * 0.03,
            left: "50%",
            transform: "translateX(-50%)",
            width: width * 0.3,
            height: width * 0.085,
            borderRadius: 99,
            background: "#000",
          }}
        />
      </div>
    </div>
  );
};

export const KeyCap: React.FC<{ label: string; size: number; press: number }> = ({ label, size, press }) => (
  <div
    style={{
      minWidth: size,
      height: size,
      padding: `0 ${size * 0.28}px`,
      borderRadius: size * 0.22,
      display: "grid",
      placeItems: "center",
      fontFamily: sans,
      fontWeight: 500,
      fontSize: size * 0.36,
      color: C.fg,
      background: "linear-gradient(180deg, #23232f, #15151f)",
      border: `1px solid ${C.borderStrong}`,
      boxShadow: `0 ${size * 0.08 * (1 - press)}px 0 #050508, 0 0 ${40 * press}px rgba(167,139,250,${0.6 * press})`,
      transform: `translateY(${size * 0.06 * press}px)`,
    }}
  >
    {label}
  </div>
);

/** Typewriter text with a blinking caret */
export const Typed: React.FC<{ text: string; start: number; cps?: number; caret?: boolean; style?: React.CSSProperties }> = ({
  text,
  start,
  cps = 1.4,
  caret = true,
  style,
}) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - start) * cps)));
  const done = n >= text.length;
  const on = !done || Math.floor(f / 15) % 2 === 0;
  return (
    <span style={style}>
      {text.slice(0, n)}
      {caret && <span style={{ display: "inline-block", width: "0.07em", height: "1em", marginLeft: 2, verticalAlign: "-0.12em", background: C.a2, opacity: on ? 1 : 0 }} />}
    </span>
  );
};
