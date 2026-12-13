import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The preview card shown when the site is shared on LinkedIn, WhatsApp, X, etc.
export const alt = "Zhir Taha — Mobile App Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const head = await readFile(join(process.cwd(), "public/images/zhira-head.png"));
  const headSrc = `data:image/png;base64,${head.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "linear-gradient(135deg, #0f1720 0%, #16212c 60%, #02569b 140%)",
          color: "#eef3f7",
        }}
      >
        <img src={headSrc} alt="" width={280} height={280} style={{ borderRadius: 999, background: "#13b9fd" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 30, color: "#13b9fd", fontWeight: 700, letterSpacing: 2 }}>ZHIRA.DEV</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Zhir Taha</div>
          <div style={{ fontSize: 40, color: "#a9b6c3" }}>Mobile App Developer · Flutter & SwiftUI</div>
        </div>
      </div>
    ),
    size,
  );
}
