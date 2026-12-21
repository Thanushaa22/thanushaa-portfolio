import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141210",
          color: "#EDE6D8",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "24px",
              letterSpacing: "0.18em",
              color: "#C8A45D",
            }}
          >
            TM // PORTFOLIO
          </div>
          <div style={{ fontSize: "20px", color: "#CEC5B4" }}>
            Bengaluru, India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#EDE6D8",
            }}
          >
            Thanusha M
          </div>
          <div style={{ fontSize: "36px", color: "#CEC5B4" }}>
            Software Engineer · Full-Stack Developer · AI &amp; GenAI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(200,164,93,0.32)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#C8A45D",
          }}
        >
          <span>5 Interactive Architectural Doors</span>
          <span>11 Engineering Case Studies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
