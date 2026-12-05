import { ImageResponse } from "next/og";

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
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 28% 22%, rgba(16, 185, 129, 0.28), rgba(9, 9, 11, 0.96) 65%)",
          borderRadius: 42,
          border: "4px solid rgba(16, 185, 129, 0.55)",
          fontFamily: "sans-serif",
          fontWeight: 800,
          letterSpacing: "-0.05em",
        }}
      >
        <span style={{ color: "#fafafa", fontSize: 82 }}>HK</span>
        <span style={{ color: "#10b981", fontSize: 86, marginLeft: 2 }}>.</span>
      </div>
    ),
    { ...size }
  );
}
