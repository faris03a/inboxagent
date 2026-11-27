import { ImageResponse } from "next/og";
import { OgMark } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090A0E",
        }}
      >
        <OgMark size={118} bg="#090A0E" fg="#EDEAE2" accent="#FF5C28" />
      </div>
    ),
    size
  );
}
