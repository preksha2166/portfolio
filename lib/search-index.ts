import { achievements } from "@/content/achievements";
import { certifications } from "@/content/certifications";
import { timeline } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";

export type Doc = {
  id: string;
  kind: "Project" | "Experience" | "Achievement" | "Certification" | "Skills" | "About";
  title: string;
  text: string;
  href: string;
  /** featured projects rank a little higher */
  boost?: number;
};

/** Every fact on the site, split into small passages for the "Ask my portfolio" retriever. Built from /content. */
export function buildIndex(): Doc[] {
  const docs: Doc[] = [];
  for (const p of projects) {
    const live = p.links?.find((l) => /live|demo|pypi/i.test(l.label));
    const meta = [
      p.event && `Built at ${p.event} hackathon.`,
      p.team && `${p.team}.`,
      live && `Deployed live: ${live.label} at ${live.href.replace(/^https?:\/\//, "")}.`,
      `Category: ${p.category}. Year ${p.year}.`,
    ]
      .filter(Boolean)
      .join(" ");
    docs.push({
      id: `p-${p.slug}`,
      kind: "Project",
      title: p.title,
      text: `${p.tagline}. ${p.description} ${meta} Stack: ${p.stack.join(", ")}.`,
      href: `/projects/${p.slug}`,
      boost: p.featured ? 1.3 : 1,
    });
    p.highlights.forEach((h, i) =>
      docs.push({ id: `p-${p.slug}-h${i}`, kind: "Project", title: p.title, text: h, href: `/projects/${p.slug}`, boost: p.featured ? 1.3 : 1 }),
    );
  }
  timeline.forEach((t, i) =>
    docs.push({
      id: `t-${i}`,
      kind: "Experience",
      title: `${t.title} · ${t.org}`,
      text: `${t.title} at ${t.org}${t.place ? `, ${t.place}` : ""}. ${t.points.join(" ")} ${(t.tags ?? []).join(", ")}`,
      href: "/#experience",
    }),
  );
  achievements.forEach((a, i) =>
    docs.push({
      id: `a-${i}`,
      kind: "Achievement",
      title: a.title,
      text: `${a.detail} (${a.kind === "hackathon" ? "Hackathon" : a.kind[0].toUpperCase() + a.kind.slice(1)}: ${a.title})`,
      href: a.project ? `/projects/${a.project}` : "/#achievements",
    }),
  );
  const byArea = new Map<string, string[]>();
  certifications.forEach((c) => byArea.set(c.area, [...(byArea.get(c.area) ?? []), `${c.title} (${c.issuer})`]));
  for (const [area, list] of byArea)
    docs.push({ id: `c-${area}`, kind: "Certification", title: `${area} certifications`, text: `Certifications in ${area}: ${list.join("; ")}.`, href: "/#certifications" });
  skillGroups.forEach((g) =>
    docs.push({ id: `s-${g.name}`, kind: "Skills", title: g.name, text: `${g.name} skills: ${g.skills.join(", ")}.`, href: "/#skills" }),
  );
  docs.push({ id: "about", kind: "About", title: "About Preksha", text: `${profile.summary} ${profile.availability}. Based in ${profile.location}.`, href: "/#about" });
  profile.principles.forEach((pr, i) =>
    docs.push({ id: `pr-${i}`, kind: "About", title: `How I build: ${pr.title}`, text: pr.body, href: "/#about" }),
  );
  return docs;
}
