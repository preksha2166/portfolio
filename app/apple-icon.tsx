import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(135deg, #fb7185, #a78bfa 55%, #22d3ee)",
          color: "white",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -3,
        }}
      >
        {profile.initials}
      </div>
    ),
    { ...size },
  );
}
