import { ImageResponse } from "next/og";

export const alt = "Duke Fredrick Attah — DevOps Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"];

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
          padding: "68px 78px",
          background:
            "radial-gradient(900px 620px at 90% -12%, rgba(255,255,255,0.98), transparent 60%), radial-gradient(820px 620px at 2% 106%, rgba(196,188,243,0.9), transparent 62%), linear-gradient(160deg, #f2f1f8 0%, #e8e7f0 55%, #efedf6 100%)",
          color: "#13131b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 20,
                background: "linear-gradient(150deg,#272733,#101018)",
                color: "#ffffff",
                fontSize: 34,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 16px 30px -16px rgba(18,18,30,0.6)",
              }}
            >
              D
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.5 }}>
                Duke Fredrick Attah
              </div>
              <div style={{ fontSize: 17, color: "#5d5e73" }}>
                DevOps Engineer
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              borderRadius: 999,
              padding: "10px 20px",
              background: "rgba(255,255,255,0.72)",
              border: "1px solid rgba(255,255,255,0.95)",
              fontSize: 18,
              color: "#393a4e",
              boxShadow: "0 14px 28px -20px rgba(64,68,120,0.5)",
            }}
          >
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                background: "#27ab89",
              }}
            />
            Open to DevOps &amp; Cloud roles
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 6,
              color: "#5d4de0",
            }}
          >
            HELLO, I&apos;M
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -3,
              marginTop: 8,
            }}
          >
            Duke Fredrick Attah
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: -1.5,
              marginTop: 4,
              color: "#6d5be6",
            }}
          >
            DevOps Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: 12 }}>
            {chips.map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: 999,
                  padding: "10px 20px",
                  background: "rgba(255,255,255,0.68)",
                  border: "1px solid rgba(255,255,255,0.95)",
                  fontSize: 21,
                  color: "#393a4e",
                }}
              >
                {chip}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 20, color: "#63647a" }}>
            dukeattah.vercel.app
          </div>
        </div>
      </div>
    ),
    size,
  );
}
