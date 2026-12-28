/**
 * Shapes for everything in /content.
 * You normally never need to edit this file: just add objects to the arrays
 * in the other content files and TypeScript will tell you if a field is missing.
 */

export type ProjectCategory =
  | "AI Agents & LLMs"
  | "RAG & Search"
  | "Machine Learning"
  | "Data Science"
  | "Full-Stack & Web"
  | "Security"
  | "Developer Tools";

export interface ProjectLink {
  label: string; // e.g. "Live demo", "Video", "Paper", "PyPI"
  href: string;
}

export interface Project {
  /** unique, url-safe id, e.g. "hybrid-rag-eval" */
  slug: string;
  title: string;
  /** one punchy line, shown under the title */
  tagline: string;
  /** 2–3 sentences: what it does and how it is built */
  description: string;
  /** 3–4 concrete facts (numbers only if real) */
  highlights: string[];
  stack: string[];
  category: ProjectCategory;
  year: number;
  /** GitHub repository URL */
  repo?: string;
  /** live demo, video, paper, package… */
  links?: ProjectLink[];
  /** e.g. "PayPal AI Hackathon 2026" */
  event?: string;
  /** e.g. "Built with Chirag Patankar" or "Team of 4 — my part: frontend & AI dialogue" */
  team?: string;
  /** featured projects get the big case-study cards at the top */
  featured?: boolean;
  /** optional screenshot in /public/projects/<file>; otherwise a generated cover is drawn */
  image?: string;
  /** optional small metric badge on the card, e.g. { value: "0.95", label: "nDCG@10" } */
  metric?: { value: string; label: string };
}

export interface SkillGroup {
  name: string;
  icon: "code" | "brain" | "bot" | "server" | "database" | "wrench" | "chart" | "shield";
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  /** "2025-11" or "2025" */
  date: string;
  /** groups certificates into filter chips */
  area: "AI & ML" | "Data Science" | "Cloud" | "Security & Networking" | "Programming" | "Professional Skills";
  /** verification / credential link if you have one */
  href?: string;
  /** pin to the top row */
  highlight?: boolean;
}

export interface TimelineItem {
  kind: "education" | "work" | "leadership";
  title: string;
  org: string;
  place?: string;
  start: string; // "2026-09"
  end?: string; // "2028-05" or undefined = Present
  points: string[];
  tags?: string[];
}

export interface Achievement {
  kind: "hackathon" | "patent" | "research" | "talk" | "showcase" | "program";
  title: string;
  detail: string;
  date: string; // "2026-12"
  project?: string; // project slug it relates to
  href?: string;
}

export interface Social {
  platform: "github" | "linkedin" | "kaggle" | "medium" | "x" | "reddit" | "leetcode" | "email" | "devpost" | "pypi" | "website";
  label: string;
  handle: string;
  href: string;
  /** shown in the "Find me online" grid */
  blurb?: string;
}
