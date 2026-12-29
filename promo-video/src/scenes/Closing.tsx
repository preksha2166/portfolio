import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { siGithub, siMedium } from "simple-icons";
import { Headline, Kicker, Pill, Pop, Sub } from "../components/ui";
import { C, GRAD, enter, lerp, mono, sans, serif, useL } from "../theme";
import { PROJECT_COUNT } from "../site";

/* ── Projects montage ──────────────────────────────── */
export type Project = { img: string; title: string; tagline: string; cat: string; event?: string; value: string; label: string; n: number };
export const PROJECTS: Project[] = [
  { n: 1, img: "projects/hybrid-rag-eval.webp", title: "hybrid-rag-eval", cat: "RAG & Search", tagline: "Enterprise RAG that measures itself and blocks regressions in CI", value: "0.950", label: "nDCG@10" },
  { n: 2, img: "projects/flake-doctor.jpg", title: "flake-doctor", cat: "Developer Tools", event: "Northeastern Seattle Showcase", tagline: "Finds flaky pytest tests in CI history, then proves the fix", value: "2k+", label: "PyPI downloads" },
  { n: 3, img: "projects/langgraph-resilient-agents.webp", title: "Resilient Agents", cat: "AI Agents", tagline: "A LangGraph multi-agent pipeline that keeps working when its parts fail", value: "24/24", label: "chaos scenarios passed" },
  { n: 4, img: "projects/visashield.webp", title: "VisaShield", cat: "Security", event: "ForgeHacks 2026", tagline: "Scam detector for international students, with injection-proof verdicts", value: "0.899", label: "F1 score" },
  { n: 5, img: "projects/kharcha.webp", title: "Kharcha", cat: "AI Agents", event: "PayPal AI Hackathon 2026", tagline: "An AI money copilot that pays only inside limits you approved", value: "6", label: "payment guard rules" },
  { n: 6, img: "projects/signalsift.webp", title: "SignalSift", cat: "AI Agents", event: "HETIC AI Agents for Founders", tagline: "Interview-synthesis agent with verified quotes and a human checkpoint", value: "100%", label: "quotes verified in code" },
  { n: 7, img: "projects/tally.webp", title: "TAlly", cat: "On-device AI", event: "Google #BuildHybridAI 2026", tagline: "Private, on-device Gemini Nano grading copilot for teaching assistants", value: "0", label: "raw answers sent to cloud" },
];

export const ProjectCard: React.FC<{ p: Project }> = ({ p: pr }) => {
  const f = useCurrentFrame();
  const { p, portrait } = useL();
  const imgW = p(920, 860);
  const imgH = imgW * 0.625;
  const zoom = lerp(f, [0, 60], [1.0, 1.06]);
  const image = (
    <div style={{ perspective: 2000 }}>
      <div
        style={{
          width: imgW,
          height: imgH,
          borderRadius: 26,
          overflow: "hidden",
          border: `1px solid ${C.borderStrong}`,
          boxShadow: "0 60px 120px -30px rgba(0,0,0,0.9), 0 0 90px -30px rgba(167,139,250,0.5)",
          transform: portrait ? undefined : "rotateY(-7deg)",
        }}
      >
        <Img src={staticFile(pr.img)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`, transformOrigin: "30% 20%" }} />
      </div>
    </div>
  );
  const text = (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: p(920, 640) }}>
      <Pop delay={2}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Pill size={22} dot={C.a2}>
            {pr.cat}
          </Pill>
          {pr.event && <Pill size={22}>{pr.event}</Pill>}
        </div>
      </Pop>
      <Headline parts={[{ t: pr.title }]} size={pr.title.length > 12 ? p(76, 84) : p(84, 96)} delay={4} />
      <Sub size={p(28, 30)} delay={8}>
        {pr.tagline}
      </Sub>
      <Pop delay={12}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 10 }}>
          <span style={{ fontFamily: sans, fontWeight: 600, fontSize: p(110, 130), letterSpacing: "-0.045em", lineHeight: 1, backgroundImage: GRAD, WebkitBackgroundClip: "text", color: "transparent" }}>
            {pr.value}
          </span>
          <span style={{ fontFamily: sans, fontSize: p(28, 30), color: C.fg2 }}>{pr.label}</span>
        </div>
      </Pop>
    </div>
  );
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: p(80, 70), left: p(80, 120), right: p(80, 120), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Kicker index="09" label="Selected work" />
        <span style={{ fontFamily: mono, fontSize: 22, color: C.muted, letterSpacing: "0.1em" }}>
          <span style={{ color: C.fg }}>{String(pr.n).padStart(2, "0")}</span> / {String(PROJECTS.length).padStart(2, "0")} of {PROJECT_COUNT}
        </span>
      </div>
      {portrait ? (
        <AbsoluteFill style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 56, paddingTop: 70 }}>
          {image}
          {text}
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", padding: "60px 120px 0", gap: 80 }}>
          {image}
          {text}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ── Motto ─────────────────────────────────────────── */
export const Motto: React.FC = () => {
  const { p } = useL();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", padding: 80 }}>
      <Kicker label="My rule of thumb" center size={p(22, 24)} />
      <div style={{ height: 34 }} />
      <Headline parts={[{ t: "AI suggests," }, { t: "code decides.", accent: true, br: true }]} size={p(128, 176)} center delay={6} stagger={5} />
      <div style={{ height: 40 }} />
      <Sub size={p(28, 32)} delay={30} center maxWidth={1100}>
        Trained models or deterministic code make the call. The LLM explains it. People approve what matters.
      </Sub>
    </AbsoluteFill>
  );
};

/* ── Hackathons & recognition ──────────────────────── */
const ROW1 = ["Atlassian Codegeist 2026", "PayPal AI Hackathon 2026", "Google #BuildHybridAI 2026", "Kiroween 2026", "ForgeHacks 2026", "Defense Tech Jam Seattle", "HETIC AI Agents for Founders"];
const ROW2 = ["Patent filed · adaptive AI tutor", "Northeastern Seattle Showcase", "Odoo Hackathon 2025", "Bitathon 2025 · GIM × SAS", "Smart India Hackathon", "TVS Credit E.P.I.C 6.0", "Review papers · synthetic data"];

const Marquee: React.FC<{ items: string[]; speed: number; size: number; accent: string }> = ({ items, speed, size, accent }) => {
  const f = useCurrentFrame();
  const all = [...items, ...items, ...items];
  return (
    <div style={{ display: "flex", gap: 18, transform: `translateX(${-1400 + f * speed}px)`, whiteSpace: "nowrap" }}>
      {all.map((t, i) => (
        <Pill key={i} size={size} dot={i % 2 ? accent : C.a2} style={{ padding: `${size * 0.7}px ${size * 1.2}px`, color: C.fg }}>
          {t}
        </Pill>
      ))}
    </div>
  );
};

export const Hackathons: React.FC = () => {
  const { p } = useL();
  const f = useCurrentFrame();
  const t = enter(f, 20, 30);
  return (
    <AbsoluteFill style={{ justifyContent: "center", flexDirection: "column", gap: p(60, 70) }}>
      <div style={{ padding: p("0 80px", "0 130px") }}>
        <Kicker index="10" label="Hackathons & recognition" />
        <div style={{ height: 24 }} />
        <Headline parts={[{ t: "12 hackathons. 1 patent." }, { t: "Always shipping.", accent: true, br: true }]} size={p(84, 104)} delay={4} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, opacity: t, transform: `rotate(-2deg) scale(1.04)`, maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)" }}>
        <Marquee items={ROW1} speed={3.2} size={p(26, 28)} accent={C.a1} />
        <Marquee items={ROW2} speed={-2.6} size={p(26, 28)} accent={C.a3} />
      </div>
      <div style={{ padding: p("0 80px", "0 130px") }}>
        <Pop delay={50}>
          <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: p(44, 52), color: C.fg, lineHeight: 1.2 }}>
            “We face this all the time.”
            <div style={{ fontFamily: sans, fontStyle: "normal", fontSize: p(22, 24), color: C.muted, marginTop: 10 }}>
              Engineers at Northeastern&apos;s Seattle showcase, on flake-doctor
            </div>
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

/* ── Full-page fly-through ─────────────────────────── */
export const FullScroll: React.FC = () => {
  const f = useCurrentFrame();
  const { p, portrait, height } = useL();
  const w = p(820, 900);
  const imgH = w * (12704 / 900); // public/img/fullpage.jpg is 900 × 12704
  const scroll = lerp(f, [0, 120], [0, imgH - height * 1.6]);
  const t = enter(f, 0, 30);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", left: p("50%", "62%"), top: "50%", perspective: 2600 }}>
        <div
          style={{
            width: w,
            height: height * 2.2,
            transform: `translate(-50%, -50%) rotateX(${32}deg) rotateZ(${-16 + 2 * t}deg) scale(${0.9 + 0.1 * t})`,
            borderRadius: 24,
            overflow: "hidden",
            border: `1px solid ${C.borderStrong}`,
            boxShadow: "0 0 140px -20px rgba(167,139,250,0.6)",
            opacity: enter(f, 0, 14),
          }}
        >
          <Img src={staticFile("img/fullpage.jpg")} style={{ width: "100%", display: "block", transform: `translateY(${-scroll}px)` }} />
        </div>
      </div>
      <AbsoluteFill
        style={{
          background: portrait
            ? "linear-gradient(180deg, rgba(7,7,12,0.95) 0%, rgba(7,7,12,0.6) 30%, transparent 55%)"
            : "linear-gradient(90deg, rgba(7,7,12,0.96) 0%, rgba(7,7,12,0.75) 38%, transparent 60%)",
        }}
      />
      <div style={{ position: "absolute", left: p(80, 130), top: p(120, 0), bottom: p(undefined, 0), display: "flex", flexDirection: "column", justifyContent: "center", width: p(920, 760) }}>
        <Kicker label={`11 sections · ${PROJECT_COUNT} projects`} />
        <div style={{ height: 24 }} />
        <Headline parts={[{ t: "All of it," }, { t: "one scroll.", accent: true, br: true }]} size={p(100, 120)} delay={4} />
      </div>
    </AbsoluteFill>
  );
};

/* ── Outro ─────────────────────────────────────────── */
const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

export const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const { p, portrait } = useL();
  const av = p(190, 200);
  const at = enter(f, 0, 30);
  const urlT = enter(f, 34, 30);
  const socials: [string, string][] = [
    [siGithub.path, "@preksha2166"],
    [LINKEDIN, "in/prekshadewoolkar"],
    [siMedium.path, "@officialpreksha2166"],
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: p(30, 26) }}>
      <div style={{ width: av, height: av, borderRadius: 999, padding: 4, background: `conic-gradient(from ${f * 2}deg, ${C.a1}, ${C.a2}, ${C.a3}, ${C.a1})`, transform: `scale(${0.6 + 0.4 * at})`, opacity: at, boxShadow: "0 0 80px -10px rgba(167,139,250,0.6)" }}>
        <Img src={staticFile("preksha.jpg")} style={{ width: "100%", height: "100%", borderRadius: 999, objectFit: "cover", objectPosition: "50% 20%", border: `4px solid ${C.bg}` }} />
      </div>
      <Headline parts={[{ t: "Preksha Dewoolkar" }]} size={p(84, 96)} center delay={10} />
      <Sub size={p(28, 30)} delay={20} center>
        AI Engineer · ML Engineer · Forward Deployed Engineer
      </Sub>
      <div style={{ height: p(16, 10) }} />
      <div style={{ opacity: urlT, transform: `translateY(${(1 - urlT) * 20}px)`, position: "relative" }}>
        <div style={{ fontFamily: mono, fontWeight: 500, fontSize: p(44, 58), color: C.fg, padding: "18px 40px", borderRadius: 22, background: "rgba(255,255,255,0.04)", border: `1px solid ${C.borderStrong}` }}>
          prekshadewoolkar.vercel.app
        </div>
        <div style={{ position: "absolute", left: 40, right: 40, bottom: -2, height: 3, borderRadius: 3, background: GRAD, transform: `scaleX(${enter(f, 50, 40)})`, transformOrigin: "left", boxShadow: "0 0 20px rgba(167,139,250,0.8)" }} />
      </div>
      <div style={{ height: p(10, 6) }} />
      <Pop delay={64}>
        <Pill size={p(24, 26)} dot={C.good}>
          Open to AI · ML · FDE roles for 2027 · Seattle, WA
        </Pill>
      </Pop>
      <div style={{ display: "flex", gap: p(16, 28), marginTop: 14, flexDirection: portrait ? "column" : "row", alignItems: "center" }}>
        {socials.map(([path, h], i) => (
          <Pop key={h} delay={76 + i * 6}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: sans, fontSize: p(24, 26), color: C.fg2 }}>
              <svg width={26} height={26} viewBox="0 0 24 24" fill={C.fg2}>
                <path d={path} />
              </svg>
              {h}
            </div>
          </Pop>
        ))}
      </div>
    </AbsoluteFill>
  );
};
