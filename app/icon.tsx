import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 16,
          backgroundImage: "linear-gradient(135deg, #fb7185, #a78bfa 55%, #22d3ee)",
          color: "white",
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        {profile.initials}
      </div>
    ),
    { ...size },
  );
}
