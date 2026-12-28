import { About } from "@/components/About";
import { AskPortfolio } from "@/components/AskPortfolio";
import { Activity } from "@/components/Activity";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journey, Recognition } from "@/components/Journey";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { StatsBand, type Stat } from "@/components/StatsBand";
import { Writing } from "@/components/Writing";
import { achievements } from "@/content/achievements";
import { certifications } from "@/content/certifications";
import { timeline } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { marquee, skillGroups } from "@/content/skills";
import { socials } from "@/content/socials";
import type { ProjectCategory } from "@/content/types";
import { getContributions, getGitHub, getLeetCode, getMedium } from "@/lib/live";
import { buildIndex } from "@/lib/search-index";
import { paletteItems } from "@/lib/site";

const SHORT: Record<ProjectCategory, string> = {
  "AI Agents & LLMs": "Agents & LLMs",
  "RAG & Search": "RAG & Search",
  "Machine Learning": "Machine Learning",
  "Data Science": "Data Science",
  "Full-Stack & Web": "Full-Stack",
  Security: "Security",
  "Developer Tools": "Dev Tools",
};

export default async function Home() {
  const [github, days, leetcode, medium] = await Promise.all([getGitHub(), getContributions(), getLeetCode(), getMedium()]);

  const stats: Stat[] = [
    { value: projects.length, label: "Projects built", sub: `${projects.filter((p) => p.featured).length} flagship case studies` },
    { value: achievements.filter((a) => a.kind === "hackathon").length, label: "Hackathons", sub: "each shipped a working product" },
    { value: certifications.length, label: "Certifications", sub: "Oracle, Altair, Google, IBM…" },
    { value: github.contributionsLastYear, label: "GitHub contributions", sub: "in the last 12 months", live: github.live },
    { value: medium.posts.length, label: "Articles", sub: "published on Medium", live: medium.live },
    { value: leetcode.solved, label: "LeetCode solved", sub: `${leetcode.medium} medium · ${leetcode.easy} easy`, live: leetcode.live },
  ];

  const chips = projects
    .filter((p) => p.featured && p.metric)
    .slice(0, 3)
    .map((p) => ({ value: p.metric!.value, label: p.metric!.label, title: p.title }));

  const facts = [
    { label: "Studying", value: "M.S. AI · Northeastern" },
    { label: "Based in", value: profile.location },
    { label: "Focus", value: "LLM apps · RAG · Agents" },
    { label: "Looking for", value: "AI / ML / FDE roles" },
  ];

  const catCounts = new Map<ProjectCategory, number>();
  projects.forEach((p) => catCounts.set(p.category, (catCounts.get(p.category) ?? 0) + 1));
  const axes = (Object.keys(SHORT) as ProjectCategory[]).map((c) => ({ label: SHORT[c], value: catCounts.get(c) ?? 0 }));

  const stackCounts = new Map<string, number>();
  projects.forEach((p) => p.stack.forEach((s) => stackCounts.set(s, (stackCounts.get(s) ?? 0) + 1)));
  const topStack = [...stackCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "AI Engineer",
    email: `mailto:${profile.email}`,
    url: profile.siteUrl,
    image: `${profile.siteUrl}${profile.photo}`,
    address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
    alumniOf: ["Northeastern University", "Shah & Anchor Kutchhi Engineering College"],
    sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
    knowsAbout: ["Artificial Intelligence", "Machine Learning", "Retrieval-Augmented Generation", "Model Context Protocol", "AI Agents"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav items={paletteItems()} initials={profile.initials} home />
      <main>
        <Hero profile={profile} socials={socials} chips={chips} />
        <Marquee items={marquee} />
        <StatsBand stats={stats} />
        <About profile={profile} facts={facts} />
        <Projects projects={projects} />
        <AskPortfolio docs={buildIndex()} />
        <Skills groups={skillGroups} axes={axes} topStack={topStack} />
        <Journey timeline={timeline} />
        <Recognition achievements={achievements} />
        <Certifications certs={certifications} />
        <Activity github={github} days={days} leetcode={leetcode} socials={socials} />
        <Writing posts={medium.posts} profileUrl={`https://medium.com/@${profile.mediumUser}`} />
        <Contact email={profile.email} socials={socials} />
      </main>
      <Footer />
    </>
  );
}
