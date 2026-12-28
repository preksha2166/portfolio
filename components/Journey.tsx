"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Award, Briefcase, FileText, GraduationCap, Lightbulb, Mic, Presentation, Trophy, Users } from "lucide-react";
import { useState } from "react";
import type { Achievement, TimelineItem } from "@/content/types";
import { cn, fmtDate, fmtRange } from "@/lib/utils";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

const KIND = {
  work: { label: "Work", icon: Briefcase, color: "var(--a3)" },
  education: { label: "Education", icon: GraduationCap, color: "var(--a2)" },
  leadership: { label: "Leadership", icon: Users, color: "var(--a1)" },
} as const;

const ACH = {
  hackathon: { icon: Trophy, label: "Hackathon", color: "var(--a4)" },
  patent: { icon: Lightbulb, label: "Patent", color: "var(--a1)" },
  research: { icon: FileText, label: "Research", color: "var(--a2)" },
  talk: { icon: Mic, label: "Talk", color: "var(--a3)" },
  showcase: { icon: Presentation, label: "Showcase", color: "var(--good)" },
  program: { icon: Award, label: "Program", color: "var(--a2)" },
} as const;

export function Journey({ timeline }: { timeline: TimelineItem[] }) {
  const [filter, setFilter] = useState<"all" | TimelineItem["kind"]>("all");
  const items = timeline.filter((t) => filter === "all" || t.kind === filter);
  return (
    <Section id="experience">
      <SectionHeading
        index="05"
        eyebrow="Journey"
        title="Where I've"
        accent="learned & worked."
        right={
          <div className="flex flex-wrap gap-2">
            {(["all", "work", "education", "leadership"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm capitalize transition-colors",
                  filter === k ? "border-fg bg-fg text-bg" : "border-line text-fg-2 hover:border-line-strong",
                )}
              >
                {k}
              </button>
            ))}
          </div>
        }
      />
      <div className="relative">
        <div aria-hidden className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-a2 via-line to-transparent md:left-1/2" />
        <ol className="space-y-6">
          {items.map((t, i) => {
            const K = KIND[t.kind];
            const left = i % 2 === 0;
            return (
              <motion.li
                key={`${t.title}-${t.org}`}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid gap-4 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
              >
                <span
                  className="absolute top-5 left-0 z-10 grid size-10 place-items-center rounded-full border border-line-strong bg-bg-2 md:left-1/2 md:-translate-x-1/2"
                  style={{ color: K.color }}
                >
                  <K.icon size={17} />
                </span>
                <div className={cn("hidden items-start pt-6 md:flex", left ? "justify-end pr-10" : "order-2 pl-10")}>
                  <span className="font-mono text-sm text-muted">{fmtRange(t.start, t.end)}</span>
                </div>
                <div
                  onMouseMove={onSpotlightMove}
                  className={cn("card spotlight p-6 transition-colors hover:border-line-strong", left ? "md:ml-10" : "md:order-1 md:mr-10")}
                >
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="rounded-full px-2.5 py-0.5 text-[11px] font-medium" style={{ color: K.color, background: `color-mix(in srgb, ${K.color} 12%, transparent)` }}>
                      {K.label}
                    </span>
                    <span className="font-mono text-xs text-muted md:hidden">{fmtRange(t.start, t.end)}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{t.title}</h3>
                  <p className="text-sm text-fg-2">
                    {t.org}
                    {t.place && <span className="text-muted"> · {t.place}</span>}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {t.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {t.tags.map((tag) => (
                        <span key={tag} className="chip !text-[11px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

export function Recognition({ achievements }: { achievements: Achievement[] }) {
  const hackathons = achievements.filter((a) => a.kind === "hackathon").length;
  const counts = [
    { n: hackathons, label: "Hackathons" },
    { n: achievements.filter((a) => a.kind === "patent").length, label: "Patent filed" },
    { n: achievements.filter((a) => a.kind === "research").length, label: "Research outputs" },
    { n: achievements.filter((a) => a.kind === "talk" || a.kind === "showcase").length, label: "Talks & showcases" },
  ];
  return (
    <Section id="achievements" className="!pt-0">
      <SectionHeading
        index="06"
        eyebrow="Recognition"
        title="Hackathons, patent"
        accent="& research."
        sub="I learn fastest under a deadline. Every hackathon below shipped a working product, and several became my strongest projects."
      />
      <Reveal className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {counts.map((c) => (
          <div key={c.label} className="rounded-2xl border border-line bg-surface px-5 py-4">
            <p className="text-3xl font-semibold tracking-tight grad-text">{c.n}</p>
            <p className="text-sm text-muted">{c.label}</p>
          </div>
        ))}
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const K = ACH[a.kind];
          const body = (
            <div
              onMouseMove={onSpotlightMove}
              className="card spotlight group flex h-full flex-col gap-3 p-5 transition-all hover:-translate-y-0.5 hover:border-line-strong"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium" style={{ color: K.color }}>
                  <span className="grid size-8 place-items-center rounded-lg" style={{ background: `color-mix(in srgb, ${K.color} 14%, transparent)` }}>
                    <K.icon size={15} />
                  </span>
                  {K.label}
                </span>
                <span className="font-mono text-xs text-muted">{fmtDate(a.date)}</span>
              </div>
              <h3 className="font-semibold tracking-tight">{a.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{a.detail}</p>
              {a.project && (
                <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs text-fg-2 group-hover:text-fg">
                  See the project <ArrowUpRight size={12} />
                </span>
              )}
            </div>
          );
          return (
            <Reveal key={a.title} delay={(i % 3) * 0.05} className="h-full">
              {a.project ? (
                <Link href={`/projects/${a.project}`} className="block h-full">
                  {body}
                </Link>
              ) : a.href ? (
                <a href={a.href} target="_blank" rel="noopener" className="block h-full">
                  {body}
                </a>
              ) : (
                body
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
