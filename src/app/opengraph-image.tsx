import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Navaneethan KV | Front-End Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#030712",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.25), transparent 45%), radial-gradient(circle at 15% 85%, rgba(56, 189, 248, 0.18), transparent 45%)",
          padding: "64px",
          fontFamily: "sans-serif",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "10px 20px",
            borderRadius: "9999px",
            border: "1px solid rgba(52, 211, 153, 0.4)",
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            color: "#34d399",
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            alignSelf: "flex-start",
          }}
        >
          AVAILABLE FOR HIRE
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Navaneethan KV
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#6ee7b7",
            }}
          >
            Front-End Developer · Angular, React & Next.js
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "rgba(255, 255, 255, 0.72)",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Building fast, scalable web apps — from enterprise booking platforms to modern UI systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "rgba(255, 255, 255, 0.6)",
          }}
        >
          <span>Associate Software Analyst @ Agilysys</span>
          <span style={{ color: "#34d399", fontWeight: 700 }}>navaneethan.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
