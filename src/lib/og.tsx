import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogImage(title: string, eyebrow = "iToolPro") {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0A1224", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#2F6BFF" }} />
          iToolPro
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#8FB0FF" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 70 ? 54 : 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
        </div>
        <div style={{ fontSize: 26, color: "#AAB4C8" }}>AI agents · AI applications · Enterprise software</div>
      </div>
    ),
    ogSize,
  );
}
