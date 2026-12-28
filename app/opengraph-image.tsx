import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { achievements } from "@/content/achievements";

export const alt = `${profile.name} — AI / ML / Forward Deployed Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public", profile.avatar.replace(/^\//, "")));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const stats = [
    [String(projects.length), "projects"],
    [String(achievements.filter((a) => a.kind === "hackathon").length), "hackathons"],
    [String(certifications.length), "certifications"],
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#07070c", color: "#eeeef3", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", top: -200, left: 300, width: 900, height: 600, borderRadius: 9999, background: "radial-gradient(closest-side, rgba(167,139,250,0.35), transparent)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -250, right: -100, width: 700, height: 600, borderRadius: 9999, background: "radial-gradient(closest-side, rgba(251,113,133,0.3), transparent)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#8d8da3" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#34d399", display: "flex" }} />
            Open to AI / ML / FDE roles · 2027
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.02 }}>{profile.name}</div>
            <div style={{ fontSize: 34, marginTop: 18, color: "#c4c4d2", display: "flex" }}>
              AI Engineer · ML Engineer · Forward Deployed Engineer
            </div>
            <div
              style={{
                fontSize: 34,
                marginTop: 26,
                backgroundImage: "linear-gradient(110deg, #fb7185, #a78bfa, #22d3ee)",
                backgroundClip: "text",
                color: "transparent",
                display: "flex",
              }}
            >
              {profile.headline}
            </div>
          </div>
          <div style={{ display: "flex", gap: 40 }}>
            {stats.map(([n, l]) => (
              <div key={l} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 44, fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 20, color: "#8d8da3" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, paddingRight: 64 }}>
          <div style={{ display: "flex", padding: 5, borderRadius: 40, backgroundImage: "linear-gradient(135deg, #fb7185, #a78bfa, #22d3ee)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} width={330} height={330} style={{ borderRadius: 36, objectFit: "cover" }} alt="" />
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
