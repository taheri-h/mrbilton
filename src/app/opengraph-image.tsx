import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const alt =
  "Bilton (mrbilton), founder building AI-native and agentic products";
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
          background: "#0a0a0a",
          padding: "48px 56px",
        }}
      >
        <img
          src={src}
          width={320}
          height={314}
          alt=""
          style={{ borderRadius: 20 }}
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
              fontSize: 20,
              letterSpacing: 3,
              color: "#d4d0c8",
              textTransform: "uppercase",
            }}
          >
            {`Bilton · ${profile.handle}`}
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 400,
              color: "#f5f3ef",
              lineHeight: 1.05,
              marginTop: 16,
            }}
          >
            Founder of Realto
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 26,
              color: "rgba(245,243,239,0.72)",
              lineHeight: 1.35,
              maxWidth: 640,
            }}
          >
            {profile.realto.line}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}