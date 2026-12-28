import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { CATEGORY_COLORS } from "@/components/ProjectCover";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const alt = "Project by Preksha Dewoolkar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** Link-preview card for each project page (LinkedIn, X, Slack…). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug) ?? projects[0];
  const [c1, c2] = CATEGORY_COLORS[p.category];
  const avatar = await readFile(join(process.cwd(), "public", profile.avatar.replace(/^\//, "")));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          backgroundColor: "#07070c",
          backgroundImage: `radial-gradient(circle at 85% 0%, ${c1}55, rgba(7,7,12,0) 55%), radial-gradient(circle at 100% 100%, ${c2}44, rgba(7,7,12,0) 50%)`,
          color: "#eeeef3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#c4c4d2" }}>
          <div style={{ width: 12, height: 12, borderRadius: 9999, background: c1, display: "flex" }} />
          {p.category}
          {p.event ? ` · ${p.event}` : ""}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
            <div style={{ fontSize: p.title.length > 22 ? 64 : 84, letterSpacing: -2, lineHeight: 1.02 }}>{p.title}</div>
            <div style={{ fontSize: 32, marginTop: 20, color: "#c4c4d2", lineHeight: 1.3 }}>{p.tagline}</div>
          </div>
          {p.metric && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                padding: "22px 30px",
                borderRadius: 24,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <div
                style={{
                  fontSize: 64,
                  backgroundImage: "linear-gradient(110deg, #fb7185, #a78bfa, #22d3ee)",
                  backgroundClip: "text",
                  color: "transparent",
                  display: "flex",
                }}
              >
                {p.metric.value}
              </div>
              <div style={{ fontSize: 20, color: "#8d8da3", display: "flex" }}>{p.metric.label}</div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", maxWidth: 760 }}>
            {p.stack.slice(0, 5).map((s) => (
              <div
                key={s}
                style={{ display: "flex", fontSize: 19, color: "#c4c4d2", padding: "7px 16px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.16)" }}
              >
                {s}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarSrc} width={56} height={56} style={{ borderRadius: 9999 }} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 22 }}>{profile.name}</div>
              <div style={{ fontSize: 17, color: "#8d8da3" }}>AI / ML Engineer</div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
