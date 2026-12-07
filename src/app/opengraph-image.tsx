import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const alt = `${profile.fullName}, founder building AI-native and agentic products`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const photo = await readFile(path.join(process.cwd(), "public/bilton.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          background: "#070707",
          padding: "48px 56px",
        }}
      >
        <img
          src={src}
          width={320}
          height={314}
          alt=""
          style={{ borderRadius: 24 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            marginLeft: 48,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              color: "#c8ff00",
              textTransform: "uppercase",
            }}
          >
            {profile.fullName}
          </div>
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: "#edebe5",
              lineHeight: 1.15,
              marginTop: 20,
              maxWidth: 680,
            }}
          >
            {profile.hook}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 24,
              color: "rgba(237,235,229,0.55)",
            }}
          >
            {`${profile.role} in ${profile.location}`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
