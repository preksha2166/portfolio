"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Calendar, Flame, GitCommitHorizontal, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import type { ContributionDay, GitHubStats, LeetCodeStats } from "@/lib/live";
import type { Social } from "@/content/types";
import { compact, fmtDate } from "@/lib/utils";
import { BrandIcon } from "./BrandIcon";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

const LANG_COLORS: Record<string, string> = {
  Python: "#22d3ee",
  TypeScript: "#a78bfa",
  JavaScript: "#fbbf24",
  HTML: "#fb7185",
  "Jupyter Notebook": "#f97316",
  CSS: "#34d399",
};

function Heatmap({ days }: { days: ContributionDay[] }) {
  const [hover, setHover] = useState<ContributionDay | null>(null);
  const weeks = useMemo(() => {
    const first = new Date(days[0][0] + "T00:00:00");
    const pad = first.getDay();
    const cells: (ContributionDay | null)[] = [...Array(pad).fill(null), ...days];
    const out: (ContributionDay | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
    return out;
  }, [days]);
  const months = useMemo(() => {
    const labels: { i: number; m: string }[] = [];
    let last = -1;
    weeks.forEach((w, i) => {
      const d = w.find(Boolean);
      if (!d) return;
      const m = new Date(d[0] + "T00:00:00").getMonth();
      if (m !== last) {
        labels.push({ i, m: new Date(d[0] + "T00:00:00").toLocaleString("en", { month: "short" }) });
        last = m;
      }
    });
    return labels;
  }, [weeks]);
  const cell = 11,
    gap = 3;
  const W = weeks.length * (cell + gap);
  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <svg viewBox={`0 0 ${W} ${7 * (cell + gap) + 18}`} className="min-w-[680px]" role="img" aria-label="GitHub contributions over the last year">
          {months.map((m, k) =>
            k === 0 && months[1]?.i - m.i < 3 ? null : (
              <text key={m.i} x={m.i * (cell + gap)} y={10} fontSize={9} fill="var(--muted)">
                {m.m}
              </text>
            ),
          )}
          {weeks.map((w, x) =>
            w.map((d, y) =>
              d ? (
                <motion.rect
                  key={d[0]}
                  x={x * (cell + gap)}
                  y={18 + y * (cell + gap)}
                  width={cell}
                  height={cell}
                  rx={2.5}
                  fill={`var(--heat-${d[2]})`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: x * 0.012 }}
                  onMouseEnter={() => setHover(d)}
                  onMouseLeave={() => setHover(null)}
                >
                  <title>{`${d[1]} contributions on ${fmtDate(d[0])}`}</title>
                </motion.rect>
              ) : null,
            ),
          )}
        </svg>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-muted">
        <span className="min-h-4">{hover ? `${hover[1]} contribution${hover[1] === 1 ? "" : "s"} on ${fmtDate(hover[0])}` : "Hover a day for details"}</span>
        <span className="flex items-center gap-1">
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="size-2.5 rounded-[3px]" style={{ background: `var(--heat-${l})` }} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}

function Donut({ lc }: { lc: LeetCodeStats }) {
  const segs = [
    { k: "Easy", v: lc.easy, total: lc.totalEasy, c: "#2dd4bf" },
    { k: "Medium", v: lc.medium, total: lc.totalMedium, c: "#fbbf24" },
    { k: "Hard", v: lc.hard, total: lc.totalHard, c: "#f43f5e" },
  ];
  const R = 54,
    C = 2 * Math.PI * R;
  const total = Math.max(lc.solved, 1);
  let offset = 0;
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative">
        <svg viewBox="0 0 140 140" className="size-40 -rotate-90">
          <circle cx="70" cy="70" r={R} fill="none" stroke="var(--surface-2)" strokeWidth="12" />
          {segs.map((s) => {
            const len = (s.v / total) * C;
            const el = (
              <motion.circle
                key={s.k}
                cx="70"
                cy="70"
                r={R}
                fill="none"
                stroke={s.c}
                strokeWidth="12"
                strokeLinecap="butt"
                strokeDasharray={`${len} ${C}`}
                strokeDashoffset={-offset}
                initial={{ strokeDasharray: `0 ${C}` }}
                whileInView={{ strokeDasharray: `${Math.max(len - 2, 0)} ${C}` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-3xl font-semibold tracking-tight">{lc.solved}</p>
            <p className="text-[11px] text-muted">solved</p>
          </div>
        </div>
      </div>
      <ul className="w-full flex-1 space-y-3">
        {segs.map((s) => (
          <li key={s.k}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="inline-flex items-center gap-1.5 text-fg-2">
                <span className="size-2 rounded-full" style={{ background: s.c }} />
                {s.k}
              </span>
              <span className="font-mono text-xs text-muted">
                <span className="text-fg">{s.v}</span> / {compact(s.total)}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className="h-full rounded-full"
                style={{ background: s.c }}
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.max((s.v / Math.max(lc.solved, 1)) * 100, s.v ? 4 : 0)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Activity({
  github,
  days,
  leetcode,
  socials,
}: {
  github: GitHubStats;
  days: ContributionDay[];
  leetcode: LeetCodeStats;
  socials: Social[];
}) {
  const langs = Object.entries(github.languages).sort((a, b) => b[1] - a[1]);
  const langTotal = langs.reduce((s, [, n]) => s + n, 0) || 1;
  const active = days.filter((d) => d[1] > 0).length;
  const best = days.reduce((m, d) => (d[1] > m[1] ? d : m), days[0]);
  let streak = 0,
    bestStreak = 0;
  for (const d of days) {
    streak = d[1] > 0 ? streak + 1 : 0;
    bestStreak = Math.max(bestStreak, streak);
  }
  const link = (p: string) => socials.find((s) => s.platform === p);
  const gh = link("github");
  const lcLink = link("leetcode");
  const kg = link("kaggle");
  const rd = link("reddit");
  const x = link("x");

  return (
    <Section id="activity">
      <SectionHeading
        index="08"
        eyebrow="Activity"
        title="Building"
        accent="in public."
        sub="Live numbers pulled from GitHub and LeetCode and refreshed automatically, so this section never goes stale."
      />

      <Reveal className="card p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-bg-2">
              <BrandIcon name="github" size={20} />
            </span>
            <div>
              <p className="font-semibold">GitHub contributions</p>
              <p className="text-sm text-muted">Last 12 months · @{gh?.handle.replace("@", "")}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            {[
              { icon: GitCommitHorizontal, v: github.contributionsLastYear.toLocaleString("en-US"), l: "contributions" },
              { icon: Calendar, v: active, l: "active days" },
              { icon: Flame, v: bestStreak, l: "best streak" },
              { icon: Trophy, v: best?.[1] ?? 0, l: "best day" },
            ].map((s) => (
              <div key={s.l} className="flex items-center gap-2">
                <s.icon size={16} className="text-muted" />
                <span className="font-semibold">{s.v}</span>
                <span className="text-muted">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
        <Heatmap days={days} />
        <div className="mt-6 border-t border-line pt-5">
          <p className="mb-3 text-xs text-muted">Repository languages · {github.publicRepos} public repos</p>
          <div className="flex h-2.5 overflow-hidden rounded-full">
            {langs.map(([l, n]) => (
              <div key={l} style={{ width: `${(n / langTotal) * 100}%`, background: LANG_COLORS[l] ?? "var(--a2)" }} title={`${l}: ${n}`} />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
            {langs.map(([l, n]) => (
              <span key={l} className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full" style={{ background: LANG_COLORS[l] ?? "var(--a2)" }} />
                {l} <span className="text-fg-2">{Math.round((n / langTotal) * 100)}%</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <Reveal className="card p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-bg-2 text-[#ffa116]">
                <BrandIcon name="leetcode" size={20} />
              </span>
              <div>
                <p className="font-semibold">LeetCode</p>
                <p className="text-sm text-muted">
                  Data structures &amp; algorithms practice{leetcode.streak ? ` · ${leetcode.streak}-day streak` : ""}
                </p>
              </div>
            </div>
            {lcLink && (
              <a href={lcLink.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-sm text-fg-2 hover:text-fg">
                Profile <ArrowUpRight size={14} />
              </a>
            )}
          </div>
          <Donut lc={leetcode} />
        </Reveal>

        <div className="grid gap-5">
          {[kg, rd, x].filter(Boolean).map((s, i) => (
            <Reveal key={s!.platform} delay={i * 0.06}>
              <a
                href={s!.href}
                target="_blank"
                rel="noopener"
                onMouseMove={onSpotlightMove}
                className="card spotlight group flex items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-line-strong"
              >
                <span
                  className="grid size-12 shrink-0 place-items-center rounded-xl border border-line-strong bg-bg-2"
                  style={{ color: s!.platform === "kaggle" ? "#20beff" : s!.platform === "reddit" ? "#ff4500" : undefined }}
                >
                  <BrandIcon name={s!.platform} size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{s!.label}</p>
                  <p className="truncate text-sm text-muted">{s!.handle}</p>
                  {s!.blurb && <p className="mt-0.5 truncate text-xs text-muted">{s!.blurb}</p>}
                </div>
                <ArrowUpRight size={18} className="text-muted transition-transform group-hover:rotate-45 group-hover:text-fg" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
