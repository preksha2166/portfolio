import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Layers, Trophy, Users } from "lucide-react";
import { BrandIcon } from "@/components/BrandIcon";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { CATEGORY_COLORS } from "@/components/ProjectCover";
import { ProjectVisual } from "@/components/ProjectVisual";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { paletteItems } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: `${p.tagline}. ${p.description}`.slice(0, 300),
    openGraph: { title: `${p.title} · ${profile.name}`, description: p.tagline },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // the shell (nav + footer) is shared by every project link; the body streams in inside Suspense
  return (
    <>
      <Nav items={paletteItems()} initials={profile.initials} />
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectBody params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

function ProjectSkeleton() {
  return (
    <main className="mx-auto w-full max-w-6xl animate-pulse px-5 pt-32 pb-20 sm:px-8">
      <div className="h-4 w-28 rounded bg-surface-2" />
      <div className="mt-10 h-14 w-2/3 rounded-2xl bg-surface-2" />
      <div className="mt-5 h-6 w-1/2 rounded bg-surface-2" />
      <div className="mt-12 aspect-[16/8] w-full rounded-[32px] bg-surface-2" />
    </main>
  );
}

async function ProjectBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const related = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const [c1, c2] = CATEGORY_COLORS[p.category];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.description,
    codeRepository: p.repo,
    programmingLanguage: p.stack.slice(0, 3),
    dateCreated: String(p.year),
    author: { "@type": "Person", name: profile.name, url: profile.siteUrl },
    url: `${profile.siteUrl}/projects/${p.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] overflow-hidden">
          <div className="bg-grid absolute inset-0 opacity-50" />
          <div
            className="absolute -top-40 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
            style={{ background: `radial-gradient(closest-side, ${c1}, ${c2}, transparent)` }}
          />
        </div>

        <article className="mx-auto w-full max-w-6xl px-5 pt-32 pb-20 sm:px-8">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
            <ArrowLeft size={15} /> All projects
          </Link>

          <header className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="chip">
                  <span className="size-1.5 rounded-full" style={{ background: c1 }} />
                  {p.category}
                </span>
                <span className="chip">
                  <Calendar size={12} /> {p.year}
                </span>
                {p.event && (
                  <span className="chip">
                    <Trophy size={12} className="text-a4" /> {p.event}
                  </span>
                )}
              </div>
              <h1 className="text-5xl font-semibold tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl">{p.title}</h1>
              <p className="mt-5 max-w-3xl text-xl leading-relaxed text-fg-2 text-pretty">{p.tagline}</p>
            </div>
            {p.metric && (
              <div className="card grad-border px-7 py-5">
                <p className="text-5xl font-semibold tracking-tight grad-text">{p.metric.value}</p>
                <p className="mt-1 text-sm text-muted">{p.metric.label}</p>
              </div>
            )}
          </header>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.03]">
                <BrandIcon name="github" size={16} /> View the code
              </a>
            )}
            {p.links?.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-3 text-sm text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
              >
                {l.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-[32px] border border-line">
            <ProjectVisual p={p} variant="hero" priority className="aspect-[16/10] w-full sm:aspect-[16/8]" />
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_320px]">
            <div>
              <h2 className="eyebrow mb-4">Overview</h2>
              <p className="text-lg leading-relaxed text-fg-2 text-pretty">{p.description}</p>

              <h2 className="eyebrow mt-12 mb-5">Highlights</h2>
              <ul className="grid gap-3">
                {p.highlights.map((h, i) => (
                  <li key={h} className="card flex gap-4 p-5">
                    <span className="font-mono text-sm grad-text font-semibold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-relaxed text-fg-2">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="card p-6">
                <h2 className="eyebrow mb-4 flex items-center gap-2">
                  <Layers size={13} /> Built with
                </h2>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              {(p.team || p.event) && (
                <div className="card space-y-3 p-6 text-sm">
                  {p.event && (
                    <p className="flex gap-2.5 text-fg-2">
                      <Trophy size={16} className="mt-0.5 shrink-0 text-a4" /> {p.event}
                    </p>
                  )}
                  {p.team && (
                    <p className="flex gap-2.5 text-fg-2">
                      <Users size={16} className="mt-0.5 shrink-0 text-muted" /> {p.team}
                    </p>
                  )}
                </div>
              )}
              <div className="card p-6">
                <p className="text-sm text-muted">Want to talk about this project?</p>
                <Link href="/#contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-fg hover:underline">
                  Get in touch <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <section className="mt-24">
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">More in {p.category}</h2>
              <div className="grid gap-4 md:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/projects/${r.slug}`} className="card group overflow-hidden transition-all hover:-translate-y-1 hover:border-line-strong">
                    <ProjectVisual p={r} className="aspect-[16/9] w-full" />
                    <div className="p-5">
                      <p className="font-semibold">{r.title}</p>
                      <p className="mt-1 text-sm text-muted">{r.tagline}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <nav className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="More projects">
            <Link href={`/projects/${prev.slug}`} className="group rounded-2xl p-4 transition-colors hover:bg-surface">
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <ArrowLeft size={13} /> Previous
              </p>
              <p className="mt-1 text-lg font-medium group-hover:text-fg">{prev.title}</p>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group rounded-2xl p-4 text-right transition-colors hover:bg-surface">
              <p className="flex items-center justify-end gap-1.5 text-xs text-muted">
                Next <ArrowRight size={13} />
              </p>
              <p className="mt-1 text-lg font-medium">{next.title}</p>
            </Link>
          </nav>
        </article>
      </main>
    </>
  );
}
