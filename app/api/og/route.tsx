import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "NextGenDev";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(90deg, #7C3AED, #10B981)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 800, padding: 40 }}>{title}</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}