import { ImageResponse } from "next/og";

export const alt = "MrBilton — AI prompts, scripts & automation";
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
          MrBilton
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#edebe5",
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          Every AI prompt. Every script. One email.
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            color: "rgba(237,235,229,0.55)",
            maxWidth: 800,
          }}
        >
          Free n8n workflows, Claude prompts & automation from every video.
        </div>
      </div>
    ),
    { ...size },
  );
}
