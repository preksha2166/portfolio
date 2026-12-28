/* eslint-disable @next/next/no-img-element -- Medium thumbnails are remote, varied and already optimized by Medium's CDN */
"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import type { MediumPost } from "@/lib/live";
import { fmtDate } from "@/lib/utils";
import { BrandIcon } from "./BrandIcon";
import { Reveal, Section, SectionHeading, onSpotlightMove } from "./ui";

/** Ask Medium's CDN for a right-sized WebP instead of the 1024px original. */
function sized(url: string, w: number) {
  if (!url.includes("cdn-images-1.medium.com")) return url;
  const id = url.split("/").pop();
  return `https://cdn-images-1.medium.com/v2/resize:fit:${w}/format:webp/${id}`;
}

export function Writing({ posts, profileUrl }: { posts: MediumPost[]; profileUrl: string }) {
  const [lead, ...rest] = posts;
  if (!lead) return null;
  return (
    <Section id="writing">
      <SectionHeading
        index="09"
        eyebrow="Writing"
        title="Notes from"
        accent="the build."
        sub="I write about applied AI on Medium: RAG, MCP, agents, small language models, and what I learn shipping each project. Pulled live from my feed."
        right={
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
          >
            <BrandIcon name="medium" size={15} /> All {posts.length}+ articles <ArrowUpRight size={14} />
          </a>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="h-full">
          <a
            href={lead.link}
            target="_blank"
            rel="noopener"
            onMouseMove={onSpotlightMove}
            className="card spotlight group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:border-line-strong"
          >
            {lead.thumbnail && (
              <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg-2">
                <img src={sized(lead.thumbnail, 800)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 text-xs">Latest</span>
              </div>
            )}
            <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
              <p className="flex items-center gap-3 text-xs text-muted">
                {fmtDate(lead.date)} <span className="inline-flex items-center gap-1"><Clock size={12} /> {lead.readMinutes} min read</span>
              </p>
              <h3 className="text-2xl font-semibold tracking-tight text-balance">{lead.title}</h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-muted">{lead.excerpt}…</p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {lead.tags.map((t) => (
                  <span key={t} className="chip !text-[11px]">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </a>
        </Reveal>

        <div className="flex flex-col gap-3">
          {rest.slice(0, 5).map((p, i) => (
            <Reveal key={p.link} delay={i * 0.05}>
              <a
                href={p.link}
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-3 pr-4 transition-all hover:border-line-strong hover:bg-surface-2"
              >
                <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-bg-2">
                  {p.thumbnail && <img src={sized(p.thumbnail, 200)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">
                    {fmtDate(p.date)} · {p.readMinutes} min
                  </p>
                  <h4 className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-fg">{p.title}</h4>
                </div>
                <ArrowUpRight size={16} className="shrink-0 text-muted transition-transform group-hover:rotate-45 group-hover:text-fg" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
