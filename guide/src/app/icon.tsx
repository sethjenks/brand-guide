import { ImageResponse } from "next/og";
import { loadBrand } from "@/lib/load-brand";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  const brand = loadBrand();
  const mark = brand.name.trim().charAt(0).toUpperCase() || "B";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#dcdcdc",
          fontSize: 20,
          fontWeight: 700,
        }}
      >
        {mark}
      </div>
    ),
    { ...size },
  );
}
