import { ImageResponse } from "next/og";
export const alt = "OnlyYou : personne ne te connaît ? Plus pour longtemps.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0b0b0c", color: "#f3f1ea", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}>
        <div style={{ fontSize: 40, fontWeight: 800, display: "flex" }}>Only<span style={{ color: "#c6f432" }}>You</span></div>
        <div style={{ fontSize: 76, fontWeight: 900, marginTop: 30, lineHeight: 1.05 }}>Personne ne te connaît ?</div>
        <div style={{ fontSize: 76, fontWeight: 900, color: "#c6f432", lineHeight: 1.05 }}>Plus pour longtemps.</div>
      </div>
    ),
    size
  );
}
