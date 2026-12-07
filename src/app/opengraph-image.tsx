import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const alt = `${profile.fullName}, founder building AI-native and agentic products`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#070707",
          padding: 64,
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            color: "#c8ff00",
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          {profile.fullName}
        </div>
        <div
          style={{
            fontSize: 52,
            fontWeight: 700,
            color: "#edebe5",
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          {profile.hook}
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            color: "rgba(237,235,229,0.55)",
          }}
        >
          {`${profile.role} in ${profile.location}`}
        </div>
      </div>
    ),
    { ...size },
  );
}
