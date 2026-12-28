"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search, Trophy, Users } from "lucide-react";
import { useMemo, useState } from "react";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";
import { BrandIcon } from "./BrandIcon";
import { CATEGORY_COLORS, ProjectCover } from "./ProjectCover";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

function Cover({ p, className }: { p: Project; className?: string }) {
  if (p.image)
    return (
      <Image src={p.image} alt={`${p.title} screenshot`} width={1200} height={750} className={cn("object-cover", className)} />
    );
  return <ProjectCover project={p} className={className} />;
}

function LinkRow({ p, small = false }: { p: Project; small?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.repo && (
        <a
          href={p.repo}
          target="_blank"
          rel="noopener"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/40 text-fg-2 transition-colors hover:border-line-strong hover:text-fg",
            small ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
          )}
        >
          <BrandIcon name="github" size={small ? 12 : 14} /> Code
        </a>
      )}
      {p.links?.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener"
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "relative z-10 inline-flex items-center gap-1 rounded-full border border-line bg-bg/40 text-fg-2 transition-colors hover:border-line-strong hover:text-fg",
            small ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
          )}
        >
          {l.label} <ArrowUpRight size={small ? 12 : 14} />
        </a>
      ))}
    </div>
  );
}

function Meta({ p }: { p: Project }) {
  if (!p.event && !p.team) return null;
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
      {p.event && (
        <span className="inline-flex items-center gap-1.5">
          <Trophy size={12} className="text-a4" /> {p.event}
        </span>
      )}
      {p.team && (
        <span className="inline-flex items-center gap-1.5">
          <Users size={12} /> {p.team}
        </span>
      )}
    </div>
  );
}

function FeaturedCard({ p, big = false, index }: { p: Project; big?: boolean; index: number }) {
  const [c1] = CATEGORY_COLORS[p.category];
  return (
    <div
      onMouseMove={onSpotlightMove}
      className={cn(
        "card spotlight group relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-line-strong",
      )}
    >
      <Link href={`/projects/${p.slug}`} className="absolute inset-0 z-[1]" aria-label={`Read the ${p.title} case study`} />
      <div className="relative overflow-hidden">
        <Cover p={p} className={cn("block h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]", big ? "aspect-[16/10] md:aspect-[2/1] lg:aspect-[5/2]" : "aspect-[16/10]")} />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="glass rounded-full px-3 py-1 text-[11px] font-medium text-fg">
            <span className="mr-1.5 inline-block size-1.5 rounded-full align-middle" style={{ background: c1 }} />
            {p.category}
          </span>
        </div>
        <span className="absolute top-4 right-4 font-mono text-xs text-white/60">{String(index + 1).padStart(2, "0")}</span>
        {p.metric && (
          <div className="glass absolute bottom-4 left-4 rounded-2xl px-4 py-2.5">
            <p className="text-2xl leading-none font-semibold tracking-tight grad-text">{p.metric.value}</p>
            <p className="mt-1 text-[11px] text-muted">{p.metric.label}</p>
          </div>
        )}
      </div>
      {big ? (
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:p-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h3>
                <p className="mt-1.5 text-lg text-fg-2">{p.tagline}</p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-muted transition-all group-hover:rotate-45 group-hover:border-line-strong group-hover:text-fg">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted">{p.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-2">
              <Meta p={p} />
              <LinkRow p={p} />
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {p.highlights.map((h, i) => (
              <li key={h} className="flex gap-3 rounded-2xl border border-line bg-bg/40 p-4 text-sm leading-relaxed text-fg-2">
                <span className="font-mono text-xs font-semibold grad-text">0{i + 1}</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-1.5 text-fg-2">{p.tagline}</p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-all group-hover:rotate-45 group-hover:border-line-strong group-hover:text-fg">
              <ArrowUpRight size={17} />
            </span>
          </div>
          <p className="line-clamp-4 text-sm leading-relaxed text-muted">{p.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {p.stack.slice(0, 6).map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-3 pt-2">
            <Meta p={p} />
            <LinkRow p={p} />
          </div>
        </div>
      )}
    </div>
  );
}

function SmallCard({ p }: { p: Project }) {
  const [c1] = CATEGORY_COLORS[p.category];
  return (
    <div
      onMouseMove={onSpotlightMove}
      className="card spotlight group relative flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-line-strong"
    >
      <Link href={`/projects/${p.slug}`} className="absolute inset-0 z-[1]" aria-label={`Details for ${p.title}`} />
      <div className="relative h-32 overflow-hidden border-b border-line">
        <Cover p={p} className="h-full w-full scale-110 opacity-80 transition-all duration-700 group-hover:scale-125 group-hover:opacity-100" />
        <span className="glass absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] text-fg">
          <span className="mr-1 inline-block size-1.5 rounded-full align-middle" style={{ background: c1 }} />
          {p.category}
        </span>
        <span className="absolute top-3 right-3 font-mono text-[10px] text-white/70">{p.year}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-lg font-semibold tracking-tight">{p.title}</h4>
          <ArrowUpRight size={16} className="mt-1 shrink-0 text-muted transition-transform group-hover:rotate-45 group-hover:text-fg" />
        </div>
        <p className="text-sm leading-relaxed text-muted">{p.tagline}</p>
        <div className="flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => (
            <span key={s} className="chip !px-2 !py-0.5 !text-[11px]">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-2.5 pt-1">
          <Meta p={p} />
          <LinkRow p={p} small />
        </div>
      </div>
    </div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured);
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => counts.set(p.category, (counts.get(p.category) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [projects]);
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (!s || `${p.title} ${p.tagline} ${p.description} ${p.stack.join(" ")} ${p.event ?? ""}`.toLowerCase().includes(s)),
    );
  }, [projects, cat, q]);
  const visible = showAll || q || cat !== "All" ? filtered : filtered.slice(0, 9);

  return (
    <Section id="work">
      <SectionHeading
        index="02"
        eyebrow="Selected work"
        title="Things I've"
        accent="shipped."
        sub="Each project starts with a real user and a real problem. Most have a live demo you can try, and the best ones come with numbers."
        right={
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-3xl font-semibold tracking-tight">{projects.length}</p>
              <p className="text-muted">projects</p>
            </div>
            <div>
              <p className="text-3xl font-semibold tracking-tight">{projects.filter((p) => p.links?.some((l) => /live|demo/i.test(l.label))).length}</p>
              <p className="text-muted">live demos</p>
            </div>
          </div>
        }
      />

      <div className="grid gap-5 md:grid-cols-2">
        {featured.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.08} className={cn(i === 0 && "md:col-span-2")}>
            <FeaturedCard p={p} big={i === 0} index={i} />
          </Reveal>
        ))}
      </div>

      {/* Explorer */}
      <div id="projects" className="mt-24 scroll-mt-28">
        <Reveal className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-3">Project archive</p>
            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Every project, <span className="font-serif font-normal italic text-muted">all {projects.length} of them.</span>
            </h3>
          </div>
          <label className="flex w-full items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm focus-within:border-line-strong lg:w-72">
            <Search size={15} className="text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or tech…"
              className="w-full bg-transparent outline-none placeholder:text-muted"
              aria-label="Search projects"
            />
          </label>
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {[["All", projects.length] as const, ...categories].map(([c, n]) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "relative isolate rounded-full border px-4 py-2 text-sm transition-colors",
                cat === c ? "border-transparent text-bg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg",
              )}
            >
              {cat === c && (
                <motion.span layoutId="cat-pill" className="absolute inset-0 -z-10 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              {c} <span className={cn("ml-1 font-mono text-xs", cat === c ? "text-bg/60" : "text-muted")}>{n}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <SmallCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {filtered.length === 0 && <p className="py-16 text-center text-muted">No projects match “{q}”.</p>}
        {!showAll && !q && cat === "All" && filtered.length > 9 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll(true)}
              className="grad-border rounded-full px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-2"
            >
              Show all {filtered.length} projects
            </button>
          </div>
        )}
      </div>
    </Section>
  );
}
