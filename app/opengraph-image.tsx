import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/site";

export const alt =
  "Sedvik Industries - Custom Roll Forming Machine Manufacturers, Bangalore (Est. 1986)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          color: "#FFFFFF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #1D6BE5",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 20,
              letterSpacing: "0.25em",
              color: "#60A5FA",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            <span>BANGALORE, INDIA · EST. 1986</span>
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#9CA3AF",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            sedvik.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
            }}
          >
            <span>SED</span>
            <span style={{ color: "#1D6BE5" }}>VIK</span>
            <span style={{ marginLeft: 24, color: "#9CA3AF", fontWeight: 700 }}>
              INDUSTRIES
            </span>
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#E5E7EB",
              lineHeight: 1.3,
              maxWidth: "960px",
            }}
          >
            Precision Roll Forming Machines &amp; Cold-Formed Metal Profiles
          </div>
          <div style={{ fontSize: 22, color: "#9CA3AF" }}>
            COPRA Germany Roll Tooling · CNC In-House Manufacturing · Global Exports
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "48px",
            borderTop: "1px solid #1F2937",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "#3B82F6" }}>
              {COMPANY.stats.yearsExperience}
            </span>
            <span style={{ fontSize: 15, color: "#9CA3AF", letterSpacing: "0.15em" }}>
              YEARS EXPERIENCE
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "#3B82F6" }}>
              {COMPANY.stats.machinesDelivered}
            </span>
            <span style={{ fontSize: 15, color: "#9CA3AF", letterSpacing: "0.15em" }}>
              MACHINES DELIVERED
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: "#3B82F6" }}>
              COPRA
            </span>
            <span style={{ fontSize: 15, color: "#9CA3AF", letterSpacing: "0.15em" }}>
              GERMANY TOOLING
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
