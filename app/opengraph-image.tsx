import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt = `${PROFILE.name} — ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const siteHost = new URL(
  (process.env.NEXT_PUBLIC_SITE_URL || "https://htooaungkhant.dev").trim()
).host;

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
          backgroundColor: "#09090b",
          padding: "64px",
          border: "1px solid #27272a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            color: "#34d399",
            fontSize: 22,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span>{PROFILE.availability}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, color: "#fafafa", letterSpacing: "-0.03em" }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: 32, color: "#10b981" }}>{PROFILE.role}</div>
          <div style={{ fontSize: 24, color: "#a1a1aa", maxWidth: 960, lineHeight: 1.4 }}>
            Next.js · TypeScript · React 19 · PostgreSQL · C Systems (42 Bangkok)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
            color: "#71717a",
            fontSize: 20,
          }}
        >
          <span>{PROFILE.location}</span>
          <span style={{ color: "#e4e4e7" }}>{siteHost}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
