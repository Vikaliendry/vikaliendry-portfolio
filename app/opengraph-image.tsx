import { ImageResponse } from "next/og";

export const alt = "Vikaliendry Nathayana | Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "linear-gradient(135deg, #0c0e12 0%, #16202e 100%)",
        color: "#eef0f4",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 30,
          color: "#60a5fa",
          marginBottom: 24,
        }}
      >
        Portfolio
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 1.05,
        }}
      >
        Vikaliendry Nathayana
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 46,
          color: "#2dd4bf",
          marginTop: 16,
        }}
      >
        Frontend Developer
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 28,
          color: "#98a1ad",
          marginTop: 40,
        }}
      >
        React.js · Next.js · React Native
      </div>
    </div>,
    { ...size },
  );
}
