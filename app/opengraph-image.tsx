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
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#07070c",
          backgroundImage:
            "radial-gradient(circle at 30% -10%, rgba(167,139,250,0.38), rgba(7,7,12,0) 55%), radial-gradient(circle at 100% 100%, rgba(251,113,133,0.30), rgba(7,7,12,0) 50%), radial-gradient(circle at 0% 100%, rgba(34,211,238,0.18), rgba(7,7,12,0) 45%)",
          color: "#eeeef3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#8d8da3" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#34d399", display: "flex" }} />
            {profile.availability || "AI / ML Engineer"}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.02 }}>{profile.name}</div>
            <div style={{ fontSize: 30, marginTop: 18, color: "#c4c4d2", display: "flex" }}>
              AI · ML · Forward Deployed Engineer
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
