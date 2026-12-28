import type { Project, ProjectCategory } from "@/content/types";
import { hash, rng } from "@/lib/utils";

/** server and browser trig can differ in the last digit; rounding keeps hydration identical */
const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Generated cover art for a project. Every project gets a unique, on-brand
 * illustration based on its category and slug, so new projects look finished
 * without needing a screenshot.
 */
export const CATEGORY_COLORS: Record<ProjectCategory, [string, string]> = {
  "RAG & Search": ["#22d3ee", "#a78bfa"],
  "AI Agents & LLMs": ["#fb7185", "#a78bfa"],
  "Machine Learning": ["#a78bfa", "#60a5fa"],
  "Data Science": ["#fbbf24", "#fb7185"],
  "Full-Stack & Web": ["#34d399", "#22d3ee"],
  Security: ["#f472b6", "#f59e0b"],
  "Developer Tools": ["#60a5fa", "#34d399"],
};

function Motif({ category, seed, c1, c2, hub }: { category: ProjectCategory; seed: number; c1: string; c2: string; hub: string }) {
  const r = rng(seed ^ 0x9e3779b9);
  switch (category) {
    case "RAG & Search": {
      return (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={150 + i * 22} y={130 + i * 26} width={260} height={180} rx={18} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={240} y={240 + i * 22} width={120 + r() * 90} height={8} rx={4} fill="rgba(255,255,255,0.22)" />
          ))}
          <circle cx={560} cy={230} r={80} fill="none" stroke={c1} strokeWidth={10} opacity={0.9} />
          <circle cx={560} cy={230} r={110} fill="none" stroke={c2} strokeWidth={1.5} opacity={0.5} strokeDasharray="4 8" />
          <line x1={617} y1={287} x2={680} y2={350} stroke={c1} strokeWidth={16} strokeLinecap="round" />
          {[0.95, 0.82, 0.7].map((v, i) => (
            <g key={i}>
              <rect x={500} y={380 + i * 22} width={170 * v} height={10} rx={5} fill={i === 0 ? c1 : c2} opacity={1 - i * 0.25} />
            </g>
          ))}
        </g>
      );
    }
    case "AI Agents & LLMs": {
      const center = { x: 400, y: 250 };
      const n = 4 + Math.floor(r() * 4);
      const glyph = Math.floor(r() * 4);
      const spin = r() * Math.PI;
      const sats = Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + spin + r() * 0.3;
        const d = 150 + r() * 40;
        return { x: round(center.x + Math.cos(a) * d * 1.35), y: round(center.y + Math.sin(a) * d * 0.85) };
      });
      return (
        <g>
          {sats.map((s, i) => (
            <line key={i} x1={center.x} y1={center.y} x2={s.x} y2={s.y} stroke={i % 2 ? c2 : c1} strokeWidth={2} strokeDasharray="6 6" opacity={0.7} />
          ))}
          {sats.map((s, i) => (
            <g key={`n${i}`}>
              <rect x={s.x - 34} y={s.y - 22} width={68} height={44} rx={12} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" />
              <rect x={s.x - 18} y={s.y - 4} width={36} height={8} rx={4} fill="rgba(255,255,255,0.35)" />
            </g>
          ))}
          <circle cx={center.x} cy={center.y} r={58} fill={c1} opacity={0.18} />
          <circle cx={center.x} cy={center.y} r={40} fill={`url(#${hub})`} />
          {glyph === 0 && (
            <path d={`M${center.x - 14} ${center.y + 2} l10 10 l20 -22`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          )}
          {glyph === 1 && (
            <path d={`M${center.x} ${center.y - 20} L${center.x + 6} ${center.y - 6} L${center.x + 20} ${center.y} L${center.x + 6} ${center.y + 6} L${center.x} ${center.y + 20} L${center.x - 6} ${center.y + 6} L${center.x - 20} ${center.y} L${center.x - 6} ${center.y - 6} Z`} fill="#fff" />
          )}
          {glyph === 2 && (
            <g fill="#fff">
              <rect x={center.x - 18} y={center.y - 14} width={36} height={24} rx={8} />
              <path d={`M${center.x - 8} ${center.y + 10} l-6 10 l14 -10 z`} />
            </g>
          )}
          {glyph === 3 && <path d={`M${center.x + 4} ${center.y - 22} L${center.x - 12} ${center.y + 4} H${center.x} L${center.x - 4} ${center.y + 22} L${center.x + 12} ${center.y - 4} H${center.x} Z`} fill="#fff" />}
        </g>
      );
    }
    case "Machine Learning": {
      const options = [
        [4, 6, 6, 3],
        [3, 5, 5, 5, 2],
        [5, 7, 4, 2],
        [3, 6, 3],
        [6, 4, 6, 4, 1],
      ];
      const layers = options[Math.floor(r() * options.length)];
      const span = 420 / (layers.length - 1);
      const pts = layers.map((n, li) =>
        Array.from({ length: n }, (_, k) => ({ x: round(190 + li * span), y: 250 + (k - (n - 1) / 2) * 48 })),
      );
      return (
        <g>
          {pts.slice(0, -1).map((L, li) =>
            L.flatMap((a, ai) =>
              pts[li + 1].map((b, bi) => (
                <line key={`${li}-${ai}-${bi}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={r() > 0.5 ? c1 : c2} strokeWidth={1.2} opacity={0.15 + r() * 0.45} />
              )),
            ),
          )}
          {pts.flat().map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={12} fill={i % 3 ? "rgba(255,255,255,0.1)" : c1} stroke="rgba(255,255,255,0.5)" strokeWidth={1.5} />
          ))}
          <path d="M640 380 Q 680 300 720 330 T 780 260" stroke={c2} strokeWidth={4} fill="none" opacity={0.8} />
        </g>
      );
    }
    case "Data Science": {
      const bars = Array.from({ length: 9 }, () => 50 + r() * 190);
      const line = bars.map((b, i) => `${i ? "L" : "M"}${175 + i * 55} ${390 - b - 30}`).join(" ");
      return (
        <g>
          <line x1={150} y1={392} x2={680} y2={392} stroke="rgba(255,255,255,0.3)" />
          {bars.map((b, i) => (
            <rect key={i} x={160 + i * 55} y={390 - b} width={30} height={b} rx={6} fill={i % 2 ? c2 : c1} opacity={0.35 + (i / bars.length) * 0.6} />
          ))}
          <path d={line} stroke="#fff" strokeWidth={3} fill="none" opacity={0.85} />
          {bars.map((b, i) => (
            <circle key={i} cx={175 + i * 55} cy={390 - b - 30} r={5} fill="#fff" />
          ))}
        </g>
      );
    }
    case "Full-Stack & Web": {
      return (
        <g>
          <rect x={150} y={110} width={500} height={300} rx={20} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" />
          <line x1={150} y1={150} x2={650} y2={150} stroke="rgba(255,255,255,0.2)" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={176 + i * 20} cy={130} r={6} fill={[c1, "#fbbf24", c2][i]} />
          ))}
          <rect x={180} y={175} width={200} height={20} rx={8} fill={c1} opacity={0.85} />
          <rect x={180} y={208} width={280} height={10} rx={5} fill="rgba(255,255,255,0.3)" />
          <rect x={180} y={226} width={230} height={10} rx={5} fill="rgba(255,255,255,0.2)" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={180 + i * 152} y={265} width={136} height={115} rx={14} fill="rgba(255,255,255,0.06)" stroke={i === 1 ? c2 : "rgba(255,255,255,0.2)"} />
          ))}
          <rect x={560} y={330} width={160} height={110} rx={16} fill="rgba(10,10,20,0.6)" stroke={c2} />
          <text x={578} y={368} fontFamily="monospace" fontSize={16} fill={c2}>{"</>"}</text>
          <rect x={578} y={388} width={110} height={8} rx={4} fill="rgba(255,255,255,0.3)" />
          <rect x={578} y={406} width={80} height={8} rx={4} fill="rgba(255,255,255,0.2)" />
        </g>
      );
    }
    case "Security": {
      const hex = (cx: number, cy: number, s: number) =>
        Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI / 3) * i + Math.PI / 6;
          return `${round(cx + s * Math.cos(a))},${round(cy + s * Math.sin(a))}`;
        }).join(" ");
      return (
        <g>
          {Array.from({ length: 7 }, (_, x) =>
            Array.from({ length: 5 }, (_, y) => (
              <polygon key={`${x}-${y}`} points={hex(130 + x * 92 + (y % 2) * 46, 90 + y * 80, 44)} fill="none" stroke="rgba(255,255,255,0.1)" />
            )),
          )}
          <path d="M400 120 L520 165 V265 C520 340 465 385 400 410 C335 385 280 340 280 265 V165 Z" fill={`url(#${hub})`} opacity={0.95} />
          <path d="M400 150 L495 186 V265 C495 325 452 362 400 382 Z" fill="rgba(255,255,255,0.18)" />
          <path d="M355 268 l32 32 l60 -66" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    }
    case "Developer Tools":
    default: {
      const rows = Array.from({ length: 7 }, () => 80 + r() * 260);
      return (
        <g>
          <rect x={140} y={110} width={520} height={300} rx={18} fill="rgba(8,8,16,0.75)" stroke="rgba(255,255,255,0.22)" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={166 + i * 20} cy={134} r={6} fill="rgba(255,255,255,0.3)" />
          ))}
          <text x={170} y={185} fontFamily="monospace" fontSize={20} fill={c1}>$</text>
          <rect x={195} y={171} width={210} height={14} rx={6} fill="rgba(255,255,255,0.55)" />
          {rows.map((w, i) => (
            <g key={i}>
              <rect x={170} y={208 + i * 26} width={14} height={14} rx={3} fill={i === 2 || i === 5 ? "#f87171" : c2} opacity={0.9} />
              <rect x={194} y={210 + i * 26} width={w} height={10} rx={5} fill="rgba(255,255,255,0.22)" />
            </g>
          ))}
          <rect x={560} y={300} width={150} height={60} rx={14} fill={c1} opacity={0.95} />
          <text x={578} y={338} fontFamily="monospace" fontSize={18} fontWeight={700} fill="#0b0b12">PASS ✓</text>
        </g>
      );
    }
  }
}

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const seed = hash(project.slug);
  const r = rng(seed);
  const [a, b] = CATEGORY_COLORS[project.category] ?? ["#a78bfa", "#22d3ee"];
  const [c1, c2] = seed % 2 ? [a, b] : [b, a];
  const id = `p${seed.toString(36)}`;
  const blobs = Array.from({ length: 3 }, (_, i) => ({ x: r() * 800, y: r() * 500, s: 180 + r() * 180, c: i % 2 ? c2 : c1 }));
  const stars = Array.from({ length: 40 }, () => ({ x: r() * 800, y: r() * 500, o: r() * 0.5 }));

  return (
    <svg viewBox="0 0 800 500" className={className} role="img" aria-label={`${project.title} cover art`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${id}-bg`} cx="30%" cy="20%" r="100%">
          <stop offset="0%" stopColor="#1a1630" />
          <stop offset="100%" stopColor="#07070c" />
        </radialGradient>
        <linearGradient id={`${id}-hub`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="60" />
        </filter>
        <pattern id={`${id}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-bg)`} />
      <g filter={`url(#${id}-blur)`} opacity={0.55}>
        {blobs.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.s} fill={b.c} />
        ))}
      </g>
      <rect width="800" height="500" fill={`url(#${id}-grid)`} />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={1.2} fill="#fff" opacity={s.o} />
      ))}
      <Motif category={project.category} seed={seed} c1={c1} c2={c2} hub={`${id}-hub`} />
    </svg>
  );
}
