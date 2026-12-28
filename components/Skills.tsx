"use client";

import { motion } from "motion/react";
import { BarChart3, Bot, Brain, Code2, Database, Server, Shield, Wrench } from "lucide-react";
import type { SkillGroup } from "@/content/types";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

const ICONS = { code: Code2, brain: Brain, bot: Bot, server: Server, database: Database, wrench: Wrench, chart: BarChart3, shield: Shield };

function Radar({ axes }: { axes: { label: string; value: number }[] }) {
  const size = 340;
  const c = size / 2;
  const R = 118;
  const max = Math.max(...axes.map((a) => a.value), 1);
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [Math.round((c + Math.cos(a) * r) * 100) / 100, Math.round((c + Math.sin(a) * r) * 100) / 100] as const;
  };
  const poly = axes.map((a, i) => pt(i, R * (0.18 + 0.82 * (a.value / max))).join(",")).join(" ");
  return (
    <svg viewBox={`-50 -10 ${size + 100} ${size + 20}`} className="h-auto w-full max-w-[440px] overflow-visible" role="img" aria-label="Project focus by area">
      <defs>
        <linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--a1)" stopOpacity="0.55" />
          <stop offset="50%" stopColor="var(--a2)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--a3)" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon key={f} points={axes.map((_, i) => pt(i, R * f).join(",")).join(" ")} fill="none" stroke="var(--border-strong)" strokeDasharray={f === 1 ? "0" : "3 4"} />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--border)" />;
      })}
      <motion.polygon
        points={poly}
        fill="url(#radar-fill)"
        stroke="var(--a2)"
        strokeWidth={2}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: `${c}px ${c}px` }}
      />
      {axes.map((a, i) => {
        const [x, y] = pt(i, R * (0.18 + 0.82 * (a.value / max)));
        return <circle key={`d${i}`} cx={x} cy={y} r={3.5} fill="var(--fg)" />;
      })}
      {axes.map((a, i) => {
        const [x, y] = pt(i, R + 26);
        return (
          <text key={`t${i}`} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="10.5" fill="var(--muted)">
            {a.label}
            <tspan x={x} dy="13" fill="var(--fg)" fontWeight="600">
              {a.value}
            </tspan>
          </text>
        );
      })}
    </svg>
  );
}

export function Skills({
  groups,
  axes,
  topStack,
}: {
  groups: SkillGroup[];
  axes: { label: string; value: number }[];
  topStack: { name: string; count: number }[];
}) {
  const maxCount = Math.max(...topStack.map((t) => t.count), 1);
  return (
    <Section id="skills">
      <SectionHeading
        index="04"
        eyebrow="Skills"
        title="The toolkit behind"
        accent="the work."
        sub="Counted from the projects on this page, not self-rated bars. The chart and the usage list update automatically whenever a project is added."
      />

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="card flex flex-col items-center p-6 sm:p-8">
          <p className="eyebrow mb-2 self-start">Projects by area</p>
          <Radar axes={axes} />
        </Reveal>
        <Reveal delay={0.08} className="card p-6 sm:p-8">
          <p className="eyebrow mb-6">Most-used tech across projects</p>
          <ul className="space-y-3.5">
            {topStack.map((t, i) => (
              <li key={t.name} className="grid grid-cols-[8.5rem_1fr_2rem] items-center gap-3 text-sm sm:grid-cols-[10rem_1fr_2rem]">
                <span className="truncate text-fg-2">{t.name}</span>
                <span className="relative h-2.5 overflow-hidden rounded-full bg-surface-2">
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ background: "var(--grad)" }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(t.count / maxCount) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
                <span className="text-right font-mono text-xs text-muted">{t.count}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="orphan-fill mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => {
          const Icon = ICONS[g.icon] ?? Code2;
          return (
            <Reveal key={g.name} delay={(i % 3) * 0.06} className="h-full">
              <div onMouseMove={onSpotlightMove} className="card spotlight h-full p-6 transition-colors hover:border-line-strong">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-line-strong bg-bg-2">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">{g.name}</h3>
                  <span className="ml-auto font-mono text-xs text-muted">{g.skills.length}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className="chip transition-colors hover:border-line-strong hover:text-fg">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
