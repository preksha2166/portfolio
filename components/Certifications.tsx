"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BadgeCheck, ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import type { Certification } from "@/content/types";
import { cn, fmtDate } from "@/lib/utils";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

const ISSUER_COLORS: Record<string, string> = {
  Oracle: "#f43f5e",
  Altair: "#a78bfa",
  "Google Cloud": "#60a5fa",
  "IBM · Coursera": "#3b82f6",
  "Cisco Networking Academy": "#22d3ee",
  "Cisco · Python Institute": "#22d3ee",
  "Infosys Springboard": "#34d399",
};
const issuerColor = (i: string) => ISSUER_COLORS[i] ?? "var(--a2)";

function initials(s: string) {
  return s
    .replace(/[·&]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function Certifications({ certs }: { certs: Certification[] }) {
  const areas = useMemo(() => {
    const m = new Map<string, number>();
    certs.forEach((c) => m.set(c.area, (m.get(c.area) ?? 0) + 1));
    return [...m.entries()];
  }, [certs]);
  const issuers = useMemo(() => {
    const m = new Map<string, number>();
    certs.forEach((c) => {
      const key = c.issuer.split(" · ")[0];
      m.set(key, (m.get(key) ?? 0) + 1);
    });
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [certs]);
  const [area, setArea] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const pinned = certs.filter((c) => c.highlight);
  const list = certs.filter((c) => !c.highlight && (area === "All" || c.area === area));
  const shown = expanded ? list : list.slice(0, 12);

  return (
    <Section id="certifications">
      <SectionHeading
        index="07"
        eyebrow="Certifications"
        title="Always"
        accent="learning."
        sub={`${certs.length} certifications and badges from ${issuers.length} organizations, from Oracle's Generative AI Professional to Altair's Machine Learning Master track.`}
      />

      {/* issuer distribution bar */}
      <Reveal className="mb-8">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-2">
          {issuers.map(([name, n], i) => (
            <motion.div
              key={name}
              title={`${name}: ${n}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${(n / certs.length) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.06 }}
              style={{ background: issuerColor(name === "IBM" ? "IBM · Coursera" : name === "Cisco" ? "Cisco Networking Academy" : name) }}
              className="h-full border-r border-bg last:border-0"
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
          {issuers.map(([name, n]) => (
            <span key={name} className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: issuerColor(name === "IBM" ? "IBM · Coursera" : name === "Cisco" ? "Cisco Networking Academy" : name) }} />
              {name} <span className="text-fg-2">{n}</span>
            </span>
          ))}
        </div>
      </Reveal>

      {/* pinned */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pinned.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 0.06} className="h-full">
            <div
              onMouseMove={onSpotlightMove}
              className="card spotlight group relative flex h-full items-start gap-4 overflow-hidden p-5 transition-all hover:-translate-y-0.5 hover:border-line-strong"
            >
              <div aria-hidden className="absolute -top-16 -right-16 size-40 rounded-full opacity-25 blur-2xl" style={{ background: issuerColor(c.issuer) }} />
              <span
                className="relative grid size-12 shrink-0 place-items-center rounded-2xl text-sm font-bold text-white"
                style={{ background: `linear-gradient(135deg, ${issuerColor(c.issuer)}, color-mix(in srgb, ${issuerColor(c.issuer)} 40%, #000))` }}
              >
                {initials(c.issuer)}
              </span>
              <div className="relative">
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <BadgeCheck size={13} className="text-good" /> {c.issuer} · {fmtDate(c.date)}
                </p>
                <h3 className="mt-1 font-semibold leading-snug tracking-tight">{c.title}</h3>
                {c.href && (
                  <a href={c.href} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 text-xs text-fg-2 hover:text-fg">
                    Verify <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* all others */}
      <div className="mt-10 mb-5 flex flex-wrap gap-2">
        {[["All", certs.length - pinned.length] as const, ...areas.map(([a]) => [a, certs.filter((c) => !c.highlight && c.area === a).length] as const)].map(
          ([a, n]) => (
            <button
              key={a}
              onClick={() => setArea(a)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                area === a ? "border-fg bg-fg text-bg" : "border-line text-fg-2 hover:border-line-strong",
              )}
            >
              {a} <span className={cn("font-mono text-xs", area === a ? "text-bg/60" : "text-muted")}>{n}</span>
            </button>
          ),
        )}
      </div>
      <motion.ul layout className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((c) => (
            <motion.li
              key={c.title}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3"
            >
              <span className="size-2 shrink-0 rounded-full" style={{ background: issuerColor(c.issuer) }} />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm leading-snug font-medium text-fg" title={c.title}>
                  {c.title}
                </p>
                <p className="truncate text-xs text-muted">
                  {c.issuer} · {fmtDate(c.date)}
                </p>
              </div>
              {c.href && (
                <a href={c.href} target="_blank" rel="noopener" aria-label={`Verify ${c.title}`} className="text-muted hover:text-fg">
                  <ArrowUpRight size={14} />
                </a>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length > 12 && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-fg-2 hover:border-line-strong hover:text-fg"
          >
            {expanded ? "Show less" : `Show all ${list.length}`}
            <ChevronDown size={15} className={cn("transition-transform", expanded && "rotate-180")} />
          </button>
        </div>
      )}
    </Section>
  );
}
