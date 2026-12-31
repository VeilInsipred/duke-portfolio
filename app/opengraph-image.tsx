import { ImageResponse } from "next/og";

export const alt = "Duke Fredrick Attah — DevOps Engineer";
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
            "radial-gradient(900px 600px at 85% 0%, rgba(94,234,212,0.28), transparent 60%), radial-gradient(800px 600px at 5% 100%, rgba(99,102,241,0.32), transparent 60%), #05080d",
          color: "#f4f8fd",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: "linear-gradient(135deg,#5eead4,#38bdf8,#a78bfa)",
              color: "#03131a",
              fontSize: 34,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            D
          </div>
          <div style={{ fontSize: 24, letterSpacing: 4, color: "#8ea0b6" }}>
            DUKE-PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#5eead4", letterSpacing: 6 }}>
            HELLO, I&apos;M
          </div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02 }}>
            Duke Fredrick Attah
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, color: "#5eead4" }}>
            DevOps Engineer
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#b3c2d4" }}>
          <span>AWS</span>
          <span style={{ color: "#5eead4" }}>·</span>
          <span>Kubernetes</span>
          <span style={{ color: "#5eead4" }}>·</span>
          <span>Terraform</span>
          <span style={{ color: "#5eead4" }}>·</span>
          <span>CI/CD</span>
          <span style={{ color: "#5eead4" }}>·</span>
          <span>Observability</span>
        </div>
      </div>
    ),
    size,
  );
}
