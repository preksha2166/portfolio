import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { CornerDownLeft, Sparkles } from "lucide-react";
import { siNextdotjs, siReact, siTailwindcss, siTypescript, siVercel } from "simple-icons";
import { BrowserFrame, Headline, KeyCap, Kicker, Part, Phone, Pill, Pop, Sub, Typed } from "../components/ui";
import { C, GRAD, enter, lerp, mono, sans, useL } from "../theme";
import { PASSAGE_COUNT, PROJECT_COUNT } from "../site";

/** Text column + visual. Landscape: side by side. Portrait: stacked. */
const FeatureLayout: React.FC<{ index: string; label: string; title: Part[]; sub: React.ReactNode; visual: React.ReactNode; extra?: React.ReactNode }> = ({
  index,
  label,
  title,
  sub,
  visual,
  extra,
}) => {
  const { portrait } = useL();
  if (portrait)
    return (
      <AbsoluteFill style={{ padding: "96px 80px 70px", flexDirection: "column" }}>
        <Kicker index={index} label={label} />
        <div style={{ height: 22 }} />
        <Headline parts={title} size={76} delay={4} />
        <div style={{ height: 20 }} />
        <Sub size={28} delay={14}>
          {sub}
        </Sub>
        {extra}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>{visual}</div>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 660, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Kicker index={index} label={label} />
        <div style={{ height: 26 }} />
        <Headline parts={title} size={80} delay={4} />
        <div style={{ height: 26 }} />
        <Sub size={29} delay={14} maxWidth={620}>
          {sub}
        </Sub>
        {extra}
      </div>
      <div style={{ position: "absolute", left: 840, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>{visual}</div>
    </AbsoluteFill>
  );
};

/** visual box size per layout */
const useV = () => {
  const { portrait } = useL();
  return portrait ? { vw: 920, vh: 640 } : { vw: 980, vh: 800 };
};

/** visual entrance: rise + tilt settle */
const Enter3D: React.FC<{ delay?: number; children: React.ReactNode; tilt?: number }> = ({ delay = 8, children, tilt = 10 }) => {
  const f = useCurrentFrame();
  const t = enter(f, delay, 34);
  return (
    <div style={{ perspective: 2000 }}>
      <div style={{ transform: `translateY(${(1 - t) * 120}px) rotateY(${-(1 - t) * tilt - 4 * t}deg) rotateX(${(1 - t) * 8}deg)`, opacity: enter(f, delay, 16) }}>
        {children}
      </div>
    </div>
  );
};

/* ── 01 Ask my portfolio ───────────────────────────── */
const Q = "Has she shipped anything with evaluation metrics?";
export const FeatAsk: React.FC = () => {
  const f = useCurrentFrame();
  const { vw, vh } = useV();
  const { portrait } = useL();
  const press = enter(f, 64, 4) * (1 - enter(f, 70, 8));
  const mix = enter(f, 70, 12);
  const fh = vh - 120;
  const imgH = vw * (2100 / 2400);
  const view = fh - vw * 0.03;
  const scroll = lerp(f, [100, 196], [0, Math.max(0, imgH - view)]);
  const bar = portrait ? 28 : 30;
  return (
    <FeatureLayout
      index="01"
      label="Ask my portfolio"
      title={[{ t: "Recruiters can" }, { t: "ask it.", accent: true, br: true }]}
      sub={`A retrieval engine that runs in the browser: BM25 over ${PASSAGE_COUNT} passages. No LLM, so it can't make things up, and every answer links to its source.`}
      visual={
        <div style={{ width: vw, display: "flex", flexDirection: "column", gap: 24 }}>
          <Pop delay={10}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "20px 22px 20px 26px",
                borderRadius: 24,
                background: C.bg2,
                border: `1.5px solid ${C.a2}`,
                boxShadow: `0 0 0 6px rgba(167,139,250,0.12), 0 30px 60px -20px rgba(0,0,0,0.8)`,
              }}
            >
              <Sparkles size={bar} color={C.a2} />
              <div style={{ flex: 1, fontFamily: sans, fontSize: bar, color: C.fg, whiteSpace: "nowrap", overflow: "hidden" }}>
                <Typed text={Q} start={14} cps={1.1} />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: C.fg,
                  color: C.bg,
                  borderRadius: 14,
                  padding: "10px 18px",
                  fontFamily: sans,
                  fontWeight: 500,
                  fontSize: bar * 0.8,
                  transform: `scale(${1 - press * 0.08})`,
                  boxShadow: `0 0 ${press * 40}px ${C.a2}`,
                }}
              >
                Ask <CornerDownLeft size={bar * 0.7} />
              </div>
            </div>
          </Pop>
          <div style={{ position: "relative" }}>
            <Pop delay={14} from={0.94}>
              <BrowserFrame src="img/ask-empty.jpg" src2="img/ask-results.jpg" mix={mix} url="prekshadewoolkar.vercel.app/#ask" width={vw} height={fh} scroll={scroll} glow={false} />
            </Pop>
            <Pop delay={110} style={{ position: "absolute", right: portrait ? 20 : -40, bottom: portrait ? -26 : 40 }}>
              <Pill size={24} dot={C.good}>
                Ranked sources, each one linked
              </Pill>
            </Pop>
          </div>
        </div>
      }
    />
  );
};

/* ── 02 Command menu ───────────────────────────────── */
export const FeatPalette: React.FC = () => {
  const f = useCurrentFrame();
  const { vw, vh } = useV();
  const press = enter(f, 16, 4) * (1 - enter(f, 22, 10));
  const mix = enter(f, 68, 14);
  return (
    <FeatureLayout
      index="02"
      label="Command menu"
      title={[{ t: "Jump anywhere" }, { t: "with Ctrl K.", accent: true, br: true }]}
      sub="A command menu over every section, project and profile, built automatically from the content files."
      visual={
        <div style={{ width: vw, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
          <Pop delay={4}>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <KeyCap label="Ctrl" size={96} press={press} />
              <span style={{ fontFamily: sans, fontSize: 40, color: C.muted }}>+</span>
              <KeyCap label="K" size={96} press={press} />
            </div>
          </Pop>
          <Pop delay={22} from={0.92}>
            <BrowserFrame src="img/palette-open.jpg" src2="img/palette-rag.jpg" mix={mix} width={vw} height={vh - 150} zoom={lerp(f, [22, 130], [1.6, 1.75])} origin="50% 16%" />
          </Pop>
        </div>
      }
    />
  );
};

/* ── 03 Live data ──────────────────────────────────── */
export const FeatLive: React.FC = () => {
  const f = useCurrentFrame();
  const { vw, vh } = useV();
  const { portrait } = useL();
  const fh = vh - 40;
  const imgH = vw * (2481 / 2400);
  const scroll = lerp(f, [24, 130], [0, imgH - (fh - vw * 0.03)]);
  const pulse = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <FeatureLayout
      index="03"
      label="Live data"
      title={[{ t: "Numbers that" }, { t: "update themselves.", accent: true, br: true }]}
      sub="GitHub, LeetCode and Medium are fetched on the server and refreshed hourly, with a saved snapshot so the page never breaks."
      visual={
        <div style={{ position: "relative" }}>
          <Enter3D>
            <BrowserFrame src="img/activity.jpg" url="prekshadewoolkar.vercel.app/#activity" width={vw} height={fh} scroll={scroll} />
          </Enter3D>
          <Pop delay={30} style={{ position: "absolute", top: 70, right: portrait ? 20 : 60 }}>
            <Pill size={24} dot={`rgba(52,211,153,${0.5 + pulse * 0.5})`} style={{ fontFamily: mono, letterSpacing: "0.15em", color: C.fg }}>
              LIVE
            </Pill>
          </Pop>
          {[
            ["554 contributions this year", C.a2],
            ["34 public repos", C.a3],
            ["10 Medium articles", C.a1],
          ].map(([t, c], i) => (
            <Pop key={t} delay={52 + i * 12} style={{ position: "absolute", left: portrait ? 30 : -70, bottom: 60 + i * 74 }}>
              <Pill size={24} dot={c}>
                {t}
              </Pill>
            </Pop>
          ))}
        </div>
      }
    />
  );
};

/* ── 04 Computed skills ────────────────────────────── */
export const FeatSkills: React.FC = () => {
  const f = useCurrentFrame();
  const { vw, vh } = useV();
  return (
    <FeatureLayout
      index="04"
      label="Skills"
      title={[{ t: "Skills counted," }, { t: "not claimed.", accent: true, br: true }]}
      sub={`The radar and the usage bars are computed from the ${PROJECT_COUNT} projects on the site. No self-rated progress bars.`}
      visual={
        <Enter3D>
          <BrowserFrame src="img/skills.jpg" url="prekshadewoolkar.vercel.app/#skills" width={vw} height={vh - 80} zoom={lerp(f, [10, 120], [1.0, 1.07])} origin="50% 45%" scroll={vw * 0.225} />
        </Enter3D>
      }
    />
  );
};

/* ── 05 Project pages ──────────────────────────────── */
export const FeatPages: React.FC = () => {
  const f = useCurrentFrame();
  const { vw } = useV();
  const { portrait } = useL();
  const w = portrait ? 700 : 760;
  const h = Math.round(w * 0.625 + w * 0.03);
  const pages = ["visashield", "flake-doctor", "hybrid-rag-eval"];
  return (
    <FeatureLayout
      index="05"
      label="Project pages"
      title={[{ t: "Every project gets" }, { t: "its own page.", accent: true, br: true }]}
      sub="Plus its own share image, search entry, sitemap line and structured data, all generated automatically."
      visual={
        <div style={{ position: "relative", width: vw, height: portrait ? 640 : 760, perspective: 2400 }}>
          {pages.map((s, i) => {
            const t = enter(f, 6 + i * 10, 30);
            const x = i * (portrait ? 70 : 90);
            const y = i * (portrait ? 70 : 90);
            return (
              <div key={s} style={{ position: "absolute", left: x, top: y, opacity: t, transform: `translateY(${(1 - t) * 160}px) rotateY(-10deg) rotateX(4deg)` }}>
                <BrowserFrame src={`img/project-${s}.jpg`} url={`prekshadewoolkar.vercel.app/projects/${s}`} width={w} height={h} glow={i === 2} />
              </div>
            );
          })}
          <Pop delay={62} style={{ position: "absolute", right: portrait ? 0 : 10, bottom: portrait ? 0 : 40 }}>
            <div style={{ position: "relative" }}>
              <Img
                src={staticFile("img/og-hybrid-rag-eval.jpg")}
                style={{ width: portrait ? 400 : 460, borderRadius: 18, border: `1px solid ${C.borderStrong}`, boxShadow: "0 40px 80px -20px rgba(0,0,0,0.9)", display: "block" }}
              />
              <div style={{ position: "absolute", top: -22, left: 20 }}>
                <Pill size={20} dot={C.a1}>
                  auto-generated share image
                </Pill>
              </div>
            </div>
          </Pop>
        </div>
      }
    />
  );
};

/* ── 06 Themes ─────────────────────────────────────── */
export const FeatTheme: React.FC = () => {
  const f = useCurrentFrame();
  const { vw } = useV();
  const w = lerp(f, [20, 50], [0, 100]) - lerp(f, [66, 92], [0, 50]);
  const fh = Math.round(vw * 0.625 + vw * 0.03);
  return (
    <FeatureLayout
      index="06"
      label="Themes"
      title={[{ t: "Dark, light," }, { t: "both audited.", accent: true, br: true }]}
      sub="Two full themes, with color contrast checked by an axe accessibility audit."
      visual={
        <Enter3D>
          <BrowserFrame src="img/hero.jpg" src2="img/hero-light.jpg" clip2={`inset(0 ${100 - w}% 0 0)`} width={vw} height={fh}>
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${w}%`,
                width: 3,
                background: GRAD,
                boxShadow: `0 0 30px 6px rgba(167,139,250,0.7)`,
                opacity: w > 0.5 && w < 99.5 ? 1 : 0,
              }}
            />
            <div style={{ position: "absolute", bottom: 24, left: 24, opacity: enter(f, 40, 10) }}>
              <Pill size={22}>☀ Light</Pill>
            </div>
            <div style={{ position: "absolute", bottom: 24, right: 24, opacity: enter(f, 80, 10) }}>
              <Pill size={22}>☾ Dark</Pill>
            </div>
          </BrowserFrame>
        </Enter3D>
      }
    />
  );
};

/* ── 07 Responsive ─────────────────────────────────── */
export const FeatMobile: React.FC = () => {
  const f = useCurrentFrame();
  const { portrait } = useL();
  const pw = portrait ? 250 : 290;
  const shots = ["m-work", "m-hero", "m-ask"];
  return (
    <FeatureLayout
      index="07"
      label="Responsive"
      title={[{ t: "Made for the" }, { t: "phone in your hand.", accent: true, br: true }]}
      sub="Every section reflows for small screens, from the hero to the activity charts."
      visual={
        <div style={{ display: "flex", gap: portrait ? 30 : 44, alignItems: "center", width: portrait ? undefined : 1000, justifyContent: "center" }}>
          {shots.map((s, i) => {
            const t = enter(f, 6 + [8, 0, 16][i], 34);
            const mid = i === 1;
            return (
              <div key={s} style={{ opacity: enter(f, 6 + [8, 0, 16][i], 14), transform: `translateY(${(1 - t) * 300 + (mid ? -30 : 30)}px) scale(${mid ? 1.06 : 0.96})` }}>
                <Phone src={`img/${s}.jpg`} width={pw} scroll={mid ? lerp(f, [50, 120], [0, 0]) : 0} />
              </div>
            );
          })}
        </div>
      }
    />
  );
};

/* ── 08 Content-driven ─────────────────────────────── */
type Tok = [string, string];
const CODE: Tok[][] = [
  [["// content/projects.ts", C.muted]],
  [["{", C.fg2]],
  [["  slug", C.a3], [": ", C.fg2], ['"flake-doctor"', C.good], [",", C.fg2]],
  [["  tagline", C.a3], [": ", C.fg2], ['"Finds flaky tests in CI"', C.good], [",", C.fg2]],
  [["  stack", C.a3], [": [", C.fg2], ['"Python"', C.good], [", ", C.fg2], ['"pytest"', C.good], ["],", C.fg2]],
  [["  metric", C.a3], [": { ", C.fg2], ["value", C.a3], [": ", C.fg2], ['"2k+"', C.good], [", ", C.fg2], ["label", C.a3], [": ", C.fg2], ['"PyPI downloads"', C.good], [" },", C.fg2]],
  [["  featured", C.a3], [": ", C.fg2], ["true", C.a1], [",", C.fg2]],
  [["},", C.fg2]],
];
const OUTPUTS = ["Project card", "Own page", "Share image", "Ctrl K entry", "Skills chart", "Ask index", "Sitemap"];
const STACK = [
  ["Next.js 16", siNextdotjs.path],
  ["React 19", siReact.path],
  ["Tailwind 4", siTailwindcss.path],
  ["TypeScript", siTypescript.path],
  ["Vercel", siVercel.path],
];

const Code: React.FC<{ start: number; size: number }> = ({ start, size }) => {
  const f = useCurrentFrame();
  let budget = Math.max(0, (f - start) * 3.2);
  return (
    <div style={{ fontFamily: mono, fontSize: size, lineHeight: 1.7, whiteSpace: "pre" }}>
      {CODE.map((line, li) => (
        <div key={li} style={{ minHeight: size * 1.7 }}>
          {line.map(([txt, col], ti) => {
            const n = Math.min(txt.length, Math.floor(budget));
            budget -= txt.length;
            return n > 0 ? (
              <span key={ti} style={{ color: col }}>
                {txt.slice(0, n)}
              </span>
            ) : null;
          })}
        </div>
      ))}
    </div>
  );
};

export const FeatContent: React.FC = () => {
  const f = useCurrentFrame();
  const { vw } = useV();
  const { portrait } = useL();
  return (
    <FeatureLayout
      index="08"
      label="Content-driven"
      title={[{ t: "One folder runs" }, { t: "the whole site.", accent: true, br: true }]}
      sub="Every word lives in /content. Add a project and the cards, counters, filters, charts, search and sitemap update on their own."
      extra={
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 34 }}>
          {STACK.map(([n, path], i) => (
            <Pop key={n} delay={24 + i * 5}>
              <Pill size={20}>
                <svg width={20} height={20} viewBox="0 0 24 24" fill={C.fg2}>
                  <path d={path} />
                </svg>
                {n}
              </Pill>
            </Pop>
          ))}
        </div>
      }
      visual={
        <div style={{ width: vw, display: "flex", flexDirection: "column", gap: 30 }}>
          <Enter3D delay={4} tilt={6}>
            <div style={{ borderRadius: 22, background: "#0d0d16", border: `1px solid ${C.borderStrong}`, boxShadow: "0 50px 100px -30px rgba(0,0,0,0.9)", overflow: "hidden" }}>
              <div style={{ display: "flex", gap: 10, padding: "16px 22px", borderBottom: `1px solid ${C.border}`, alignItems: "center", background: "#12121c" }}>
                {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                  <span key={c} style={{ width: 13, height: 13, borderRadius: 99, background: c, opacity: 0.85 }} />
                ))}
                <span style={{ marginLeft: 16, fontFamily: mono, fontSize: 18, color: C.fg2, padding: "6px 14px", background: "rgba(255,255,255,0.05)", borderRadius: 8 }}>projects.ts</span>
              </div>
              <div style={{ padding: "24px 30px" }}>
                <Code start={14} size={portrait ? 21 : 23} />
              </div>
            </div>
          </Enter3D>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: portrait ? "center" : "flex-start" }}>
            {OUTPUTS.map((o, i) => {
              const t = enter(f, 92 + i * 5, 14);
              return (
                <div key={o} style={{ opacity: 0.25 + 0.75 * t, transform: `scale(${0.92 + 0.08 * t})` }}>
                  <Pill size={22} dot={t > 0.5 ? C.good : C.muted} style={{ borderColor: t > 0.5 ? "rgba(52,211,153,0.5)" : C.borderStrong, color: t > 0.5 ? C.fg : C.muted }}>
                    {o}
                  </Pill>
                </div>
              );
            })}
          </div>
        </div>
      }
    />
  );
};
