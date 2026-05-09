import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Apple touch icon — must be PNG (Apple doesn't support SVG here).
 * Rendered on demand via @vercel/og under the hood.
 */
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
          background:
            "linear-gradient(135deg, #5B1A2E 0%, #3D0F1F 100%)",
          fontSize: 120,
          fontWeight: 600,
          color: "#FAF6F2",
          fontFamily: "Georgia, serif",
          letterSpacing: "-0.04em",
          position: "relative",
          borderRadius: 40,
        }}
      >
        S
        <div
          style={{
            position: "absolute",
            top: 36,
            right: 44,
            width: 12,
            height: 12,
            borderRadius: 12,
            background: "#C9A94A",
          }}
        />
      </div>
    ),
    size
  );
}
