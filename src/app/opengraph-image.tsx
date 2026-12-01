import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "linear-gradient(135deg, #e3e6df 0%, #f3efe6 45%, #ebe1d2 100%)",
          color: "#14212b",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#1f4f5b",
            fontFamily: "sans-serif",
          }}
        >
          {site.kicker}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 700, lineHeight: 1 }}>
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 38,
              color: "#3d4a55",
              fontFamily: "sans-serif",
            }}
          >
            {site.role}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 96, height: 8, borderRadius: 4, background: "#c45c3e" }} />
          <div style={{ display: "flex", fontSize: 26, color: "#6a7580", fontFamily: "sans-serif" }}>
            n8n · WhatsApp API · Angular · Node.js · PostgreSQL
          </div>
        </div>
      </div>
    ),
    size,
  );
}
