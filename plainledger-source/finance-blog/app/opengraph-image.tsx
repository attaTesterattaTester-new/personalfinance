import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}: ${site.tagline}`;

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0b1f3a", color: "white" }}>
      <div style={{ fontSize: 90 }}>{site.name}</div>
      <div style={{ fontSize: 40, color: "#6ee7b7" }}>{site.tagline}</div>
    </div>,
    size,
  );
}
