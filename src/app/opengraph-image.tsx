import { ImageResponse } from "next/og";
import { personal } from "@/data/personal";

export const dynamic = "force-static";
export const alt = `${personal.name} — ${personal.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: 90, color: "#f4f5fb", fontFamily: "sans-serif",
          backgroundColor: "#090a0f",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(114,78,210,0.45), transparent 45%)",
        }}
      >
        <div style={{ fontSize: 26, color: "#71d9e8", letterSpacing: 4, textTransform: "uppercase" }}>Portfolio</div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 20, letterSpacing: -3 }}>{personal.name}</div>
        <div style={{ fontSize: 38, marginTop: 18, color: "#c4b5fd" }}>{personal.title}</div>
      </div>
    ),
    size,
  );
}
