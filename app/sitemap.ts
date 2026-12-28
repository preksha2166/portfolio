import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: "weekly", priority: 1 },
    ...projects.map((p) => ({ url: `${profile.siteUrl}/projects/${p.slug}`, changeFrequency: "monthly" as const, priority: p.featured ? 0.8 : 0.5 })),
  ];
}
