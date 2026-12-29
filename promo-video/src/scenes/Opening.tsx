import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { BrowserFrame, Headline, Kicker, Pill, Pop, Sub, Typed } from "../components/ui";
import { C, GRAD, enter, lerp, mono, sans, useL } from "../theme";
import { PROJECT_COUNT } from "../site";

const Center: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", ...style }}>{children}</AbsoluteFill>
);

/* ── 1. Hook ───────────────────────────────────────── */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { p } = useL();
  const linksT = enter(f, 18, 20) * (1 - enter(f, 48, 14));
  return (
    <AbsoluteFill>
      <Center style={{ padding: p(70, 160) }}>
        <Headline parts={[{ t: "Most portfolios are" }, { t: "a page of links.", br: true }]} size={p(92, 124)} center out={50} />
        <div style={{ display: "flex", gap: 18, marginTop: 44, opacity: linksT, flexWrap: "wrap", justifyContent: "center" }}>
          {["github ↗", "linkedin ↗", "resume.pdf ↗"].map((l) => (
            <span key={l} style={{ fontFamily: mono, fontSize: p(26, 30), color: C.muted, border: `1px dashed ${C.borderStrong}`, borderRadius: 12, padding: "10px 20px" }}>
              {l}
            </span>
          ))}
        </div>
      </Center>
      <Center style={{ padding: p(70, 160) }}>
        <Headline parts={[{ t: "This one is" }, { t: "a product.", accent: true, br: true }]} size={p(118, 160)} center delay={60} stagger={4} />
      </Center>
    </AbsoluteFill>
  );
};

/* ── 2. Intro: who I am ────────────────────────────── */
const ROLES = ["AI Engineer", "ML Engineer", "Forward Deployed Engineer", "LLM & Agent Builder"];

const RoleRotator: React.FC<{ start: number; every: number; size: number; center?: boolean }> = ({ start, every, size, center }) => {
  const f = useCurrentFrame();
  const local = Math.max(0, f - start);
  const idx = Math.min(ROLES.length - 1, Math.floor(local / every));
  const tIn = enter(local - idx * every, 0, 12);
  const isLast = idx === ROLES.length - 1;
  const tOut = isLast ? 0 : enter(local - idx * every, every - 8, 8);
  const appear = enter(f, start - 10, 16);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.4, fontSize: size, fontFamily: sans, opacity: appear, justifyContent: center ? "center" : "flex-start" }}>
      <span style={{ color: C.muted }}>Currently:</span>
      <span style={{ position: "relative", height: size * 1.3, overflow: "hidden", display: "inline-flex", alignItems: "center", minWidth: size * 9 }}>
        <span
          style={{
            fontWeight: 600,
            color: C.fg,
            whiteSpace: "nowrap",
            transform: `translateY(${(1 - tIn) * 100 - tOut * 100}%)`,
            opacity: tIn * (1 - tOut),
          }}
        >
          {ROLES[idx]}
        </span>
      </span>
    </div>
  );
};

const PhotoCard: React.FC<{ w: number }> = ({ w }) => {
  const f = useCurrentFrame();
  const t = enter(f, 0, 34);
  const h = w * 1.25;
  return (
    <div style={{ position: "relative", width: w, height: h, transform: `scale(${0.9 + 0.1 * t}) translateY(${(1 - t) * 40}px)`, opacity: t }}>
      <div style={{ position: "absolute", inset: -30, borderRadius: 60, background: GRAD, filter: "blur(60px)", opacity: 0.35 }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: w * 0.08,
          padding: 3,
          background: `conic-gradient(from ${f * 2.2}deg, ${C.a1}, ${C.a2}, ${C.a3}, ${C.a1})`,
        }}
      >
        <div style={{ width: "100%", height: "100%", borderRadius: w * 0.08 - 3, overflow: "hidden", background: C.bg2 }}>
          <Img
            src={staticFile("preksha.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.12 - 0.08 * enter(f, 0, 160)})`, clipPath: `inset(${(1 - t) * 100}% 0 0 0)` }}
          />
        </div>
      </div>
      <Pop delay={46} style={{ position: "absolute", left: -w * 0.18, bottom: h * 0.12 }}>
        <Pill size={w * 0.05}>🎓 M.S. Artificial Intelligence</Pill>
      </Pop>
      <Pop delay={56} style={{ position: "absolute", right: -w * 0.14, top: h * 0.08 }}>
        <Pill size={w * 0.05}>📍 Seattle, WA</Pill>
      </Pop>
    </div>
  );
};

export const Intro: React.FC = () => {
  const { p, portrait } = useL();
  const nameSize = p(112, 128);
  const text = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: portrait ? "center" : "flex-start", gap: p(18, 26) }}>
      <div style={{ fontFamily: mono, fontSize: p(28, 30), color: C.muted }}>
        <Typed text="Hi, I'm" start={10} cps={0.6} caret={false} />
      </div>
      <Headline parts={[{ t: "Preksha" }, { t: "Dewoolkar", br: true }]} size={nameSize} delay={16} stagger={5} center={portrait} weight={600} />
      <RoleRotator start={46} every={28} size={p(38, 44)} center={portrait} />
      <Pop delay={60}>
        <div style={{ fontFamily: sans, fontSize: p(26, 28), color: C.fg2, textAlign: portrait ? "center" : "left", lineHeight: 1.5 }}>
          M.S. AI · Northeastern University
          <br />
          <span style={{ color: C.muted }}>B.E. AI &amp; Data Science · CGPA 9.68</span>
        </div>
      </Pop>
      <Pop delay={74}>
        <Pill size={p(24, 26)} dot={C.good}>
          Open to AI · ML · FDE roles for 2027
        </Pill>
      </Pop>
    </div>
  );
  return portrait ? (
    <Center style={{ gap: 70, paddingTop: 30 }}>
      <PhotoCard w={360} />
      {text}
    </Center>
  ) : (
    <Center style={{ flexDirection: "row", gap: 130 }}>
      <PhotoCard w={440} />
      {text}
    </Center>
  );
};

/* ── 3. The site itself ────────────────────────────── */
export const SiteReveal: React.FC = () => {
  const f = useCurrentFrame();
  const { p, portrait, width } = useL();
  const t = enter(f, 0, 40);
  const drift = lerp(f, [40, 150], [0, 1]);
  const fw = p(width - 120, 1300);
  const fh = Math.round(fw * 0.625 + fw * 0.03);
  const chips: [string, string][] = [
    ["Next.js 16 · React 19 · Tailwind 4", C.a3],
    ["Live GitHub, LeetCode & Medium data", C.good],
    ["Ctrl K command menu", C.a2],
    ["Ask my portfolio: search in the browser", C.a1],
  ];
  const pos: React.CSSProperties[] = [
    { left: -90, top: "14%" },
    { right: -110, top: "34%" },
    { left: -70, top: "62%" },
    { right: -90, top: "82%" },
  ];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 50 }}>
      {portrait && (
        <div style={{ textAlign: "center" }}>
          <Kicker label="prekshadewoolkar.vercel.app" center size={22} />
          <div style={{ height: 18 }} />
          <Headline parts={[{ t: "Not a template." }, { t: "A product.", accent: true }]} size={78} center delay={6} />
        </div>
      )}
      <div style={{ perspective: 2200 }}>
        <div
          style={{
            transform: `translateY(${(1 - t) * 260}px) rotateX(${(1 - t) * 26}deg) scale(${(0.84 + 0.16 * t) * (1 + drift * 0.04)})`,
            opacity: enter(f, 0, 18),
            position: "relative",
          }}
        >
          <BrowserFrame src="img/hero.jpg" width={fw} height={fh} />
          {!portrait &&
            chips.map(([c, dot], i) => (
              <Pop key={c} delay={42 + i * 12} style={{ position: "absolute", ...pos[i] }}>
                <Pill size={26} dot={dot}>
                  {c}
                </Pill>
              </Pop>
            ))}
        </div>
      </div>
      {portrait && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", padding: "0 50px" }}>
          {chips.map(([c, dot], i) => (
            <Pop key={c} delay={42 + i * 10}>
              <Pill size={24} dot={dot}>
                {c}
              </Pill>
            </Pop>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ── 4. About me: numbers ──────────────────────────── */
const STATS: { v: number; dec?: number; suffix?: string; label: string }[] = [
  { v: PROJECT_COUNT, label: "projects shipped" },
  { v: 12, label: "hackathons" },
  { v: 1, label: "patent filed" },
  { v: 54, label: "certifications" },
  { v: 2, suffix: "k+", label: "PyPI downloads" },
];

const StatCard: React.FC<{ s: (typeof STATS)[number]; delay: number; size: number; style?: React.CSSProperties }> = ({ s, delay, size, style }) => {
  const f = useCurrentFrame();
  const t = enter(f, delay, 22);
  const n = s.v * enter(f, delay, 40);
  return (
    <div
      style={{
        flex: 1,
        padding: `${size * 0.32}px ${size * 0.34}px`,
        borderRadius: 26,
        background: "rgba(255,255,255,0.035)",
        border: `1px solid ${C.border}`,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
        opacity: t,
        transform: `translateY(${(1 - t) * 40}px)`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: sans,
          fontWeight: 600,
          fontSize: size,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          backgroundImage: GRAD,
          WebkitBackgroundClip: "text",
          color: "transparent",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {s.dec ? n.toFixed(s.dec) : Math.round(n)}
        {s.suffix}
      </div>
      <div style={{ fontFamily: sans, fontSize: size * 0.27, color: C.muted, marginTop: size * 0.18 }}>{s.label}</div>
    </div>
  );
};

export const AboutStats: React.FC = () => {
  const { p, portrait } = useL();
  return (
    <AbsoluteFill style={{ padding: p("110px 80px", "0 130px"), justifyContent: "center" }}>
      <Kicker index="01" label="About me" />
      <div style={{ height: 26 }} />
      <Headline parts={[{ t: "Engineer first," }, { t: "demo second.", accent: true, br: portrait }]} size={p(88, 104)} delay={4} />
      <div style={{ height: 26 }} />
      <Sub size={p(30, 32)} delay={16} maxWidth={1300}>
        I ship LLM apps end to end: RAG with real retrieval evals, MCP servers, agents with guardrails and human checkpoints, and
        on-device AI. I like the part after the demo.
      </Sub>
      <div style={{ height: p(60, 70) }} />
      {portrait ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
          {STATS.map((s, i) => (
            <StatCard key={s.label} s={s} delay={34 + i * 6} size={92} style={i === 4 ? { gridColumn: "span 2" } : undefined} />
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", gap: 24 }}>
          {STATS.map((s, i) => (
            <StatCard key={s.label} s={s} delay={34 + i * 6} size={100} />
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ── 5. Chapter card ───────────────────────────────── */
export const Chapter: React.FC = () => {
  const { p } = useL();
  return (
    <Center>
      <Kicker label="8 things most portfolios don't do" center size={p(22, 26)} />
      <div style={{ height: 30 }} />
      <Headline parts={[{ t: "What makes it" }, { t: "advanced.", accent: true, br: true }]} size={p(118, 170)} center delay={6} stagger={4} />
    </Center>
  );
};
