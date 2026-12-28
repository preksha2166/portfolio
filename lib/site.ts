import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { socials } from "@/content/socials";
import type { PaletteItem } from "@/components/CommandPalette";

/** Everything the Ctrl/⌘K command menu can jump to — built from /content automatically. */
export function paletteItems(): PaletteItem[] {
  return [
    ...[
      ["About", "#about"],
      ["Featured work", "#work"],
      ["All projects", "#projects"],
      ["Ask my portfolio", "#ask"],
      ["Skills", "#skills"],
      ["Journey", "#experience"],
      ["Hackathons & recognition", "#achievements"],
      ["Certifications", "#certifications"],
      ["GitHub & LeetCode activity", "#activity"],
      ["Writing", "#writing"],
      ["Contact", "#contact"],
    ].map(([label, href]) => ({ group: "Sections" as const, label, href })),
    ...projects.map((p) => ({
      group: "Projects" as const,
      label: p.title,
      hint: p.category,
      href: `/projects/${p.slug}`,
      keywords: `${p.tagline} ${p.stack.join(" ")} ${p.event ?? ""}`,
    })),
    ...socials
      .filter((s) => s.platform !== "email")
      .map((s) => ({ group: "Profiles" as const, label: s.label, hint: s.handle, href: s.href, icon: s.platform })),
    { group: "Actions", label: "Copy email address", hint: profile.email, action: "copy-email", value: profile.email },
    { group: "Actions", label: "Send me an email", href: `mailto:${profile.email}` },
    { group: "Actions", label: "Toggle light / dark theme", action: "toggle-theme" },
  ];
}
