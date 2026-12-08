import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ClouQ Solutions — Software Engineering Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image, generated at build time. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/clouq-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#171B19",
          color: "#F4F3EC",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 4, color: "#A5AAA1" }}>
          <div style={{ width: 12, height: 12, background: "#94c2b7" }} />
          SOFTWARE ENGINEERING STUDIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>
          <span>Not just ideas.</span>
          <span style={{ display: "flex" }}>
            We make them&nbsp;<span style={{ color: "#94c2b7" }}>work.</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#A5AAA1" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 18, color: "#F4F3EC", fontWeight: 700 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={64} height={64} alt="" />
            ClouQ Solutions
          </span>
          <span>clouqs.in</span>
        </div>
      </div>
    ),
    size,
  );
}
