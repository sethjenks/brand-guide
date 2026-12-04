import { ImageResponse } from "next/og";
import { loadBrand } from "@/lib/load-brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const brand = loadBrand();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#dcdcdc",
          color: "#111111",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          Brand Guide
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 0.95,
          }}
        >
          {brand.name}
        </div>
      </div>
    ),
    { ...size },
  );
}
