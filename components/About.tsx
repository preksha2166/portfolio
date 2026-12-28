"use client";

import { motion, useReducedMotion } from "motion/react";
import { Eye, Gauge, GraduationCap, Lock, MapPin, Rocket, ShieldCheck, Target, Users } from "lucide-react";
import type { Profile } from "@/content/profile";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

const STAGES = [
  { label: "Discover", sub: "talk to users, find the real pain", icon: Users },
  { label: "Prototype", sub: "LLM + retrieval + tools", icon: Rocket },
  { label: "Guardrail", sub: "code decides, people approve", icon: ShieldCheck },
  { label: "Evaluate", sub: "golden sets, ablations, CI gates", icon: Gauge },
  { label: "Ship", sub: "live demo, docs, monitoring", icon: Target },
];

const PRINCIPLE_ICONS = [ShieldCheck, Users, Lock, Gauge];
const FACT_ICONS = [GraduationCap, MapPin, Target, Eye];

function Pipeline() {
  const reduce = useReducedMotion();
  return (
    <div className="card relative flex h-full flex-col overflow-hidden p-6 sm:p-8">
      <p className="eyebrow mb-6">How I ship an AI feature</p>
      <div className="relative">
        {/* rail */}
        <div className="absolute top-0 bottom-0 left-[19px] w-px bg-line" aria-hidden />
        {!reduce && (
          <motion.div
            aria-hidden
            className="absolute left-[16px] h-16 w-[7px] rounded-full blur-[2px]"
            style={{ background: "var(--grad)" }}
            animate={{ top: ["-10%", "95%"] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <ol className="relative space-y-5">
          {STAGES.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-4"
            >
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-xl border border-line-strong bg-bg-2 text-fg">
                <s.icon size={17} />
              </span>
              <div className="flex flex-1 items-baseline justify-between gap-3 border-b border-dashed border-line pb-4">
                <p className="font-medium">
                  <span className="mr-2 font-mono text-xs text-muted">0{i + 1}</span>
                  {s.label}
                </p>
                <p className="text-right text-xs text-muted sm:text-sm">{s.sub}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="mt-auto pt-8">
        <div className="rounded-2xl border border-line bg-bg-2/60 p-4">
          <p className="text-xs text-muted">Exploring next</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Agent evaluation", "Small language models", "Fine-tuning (LoRA)", "Retrieval at scale"].map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function About({ profile, facts }: { profile: Profile; facts: { label: string; value: string }[] }) {
  return (
    <Section id="about">
      <SectionHeading
        index="01"
        eyebrow="About"
        title="Engineer first,"
        accent="demo second."
        sub="I care about the part after the demo: talking to users, adding guardrails, measuring quality, and shipping something that keeps working when real people use it."
      />

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="card flex flex-col justify-between gap-8 p-6 sm:p-8">
          <div className="space-y-4 text-lg leading-relaxed text-fg-2 text-pretty">
            <p>
              I&apos;m <span className="text-fg">{profile.firstName}</span>, an AI engineer finishing an M.S. in Artificial
              Intelligence at Northeastern University in Seattle, after a B.E. in AI &amp; Data Science (CGPA 9.68).
            </p>
            <p>
              Most of what I build starts with one real person and one real problem: international students getting scam
              calls, TAs grading at 2 a.m., founders drowning in interview notes, engineers fighting flaky CI. I ship the
              fix end to end, then prove it works with numbers.
            </p>
            <p className="text-muted">
              My rule of thumb: <span className="font-serif text-xl text-fg italic">&ldquo;{profile.motto}&rdquo;</span>
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {facts.map((f, i) => {
              const Icon = FACT_ICONS[i % FACT_ICONS.length];
              return (
                <div key={f.label} className="rounded-2xl border border-line bg-surface p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-muted">
                    <Icon size={13} />
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-fg">{f.value}</dd>
                </div>
              );
            })}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <Pipeline />
        </Reveal>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profile.principles.map((p, i) => {
          const Icon = PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length];
          return (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div onMouseMove={onSpotlightMove} className="card spotlight group h-full p-6 transition-colors hover:border-line-strong">
                <div className="mb-5 flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl text-white" style={{ background: "var(--grad)" }}>
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
