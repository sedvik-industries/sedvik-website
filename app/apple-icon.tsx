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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0A",
          borderBottom: "14px solid #1D6BE5",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ fontSize: 100, fontWeight: 900, lineHeight: 1 }}>S</span>
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.25em",
            color: "#60A5FA",
            marginTop: 4,
          }}
        >
          SEDVIK
        </span>
      </div>
    ),
    { ...size }
  );
}
