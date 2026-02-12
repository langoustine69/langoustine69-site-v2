import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") ?? "langoustine69.dev";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          color: "#e4e4e7",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px",
          border: "1px solid #3f3f46"
        }}
      >
        <div style={{ fontSize: 32, color: "#ef4444" }}>langoustine69@portfolio:~$</div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 28, color: "#22c55e" }}>● live on x402</div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
