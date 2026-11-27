import { ImageResponse } from "next/og";
import { loadGoogleFont, OgMark } from "@/lib/og";

export const alt = "InboxAgent — Wake up to inbox zero. The AI support agent that works the night shift.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#090A0E";
const PAPER = "#EDEAE2";
const ACCENT = "#FF5C28";

export default async function OpengraphImage() {
  const sansText = "InboxAgentWake up toThe AI support agent that works the night shift.02:13 AM·47 resolved overnight0123456789";
  const [sans, serif] = await Promise.all([
    loadGoogleFont("Geist", "wght@600", sansText),
    loadGoogleFont("Instrument+Serif", "ital@1", "inbox zero."),
  ]);

  const fonts: { name: string; data: ArrayBuffer; style: "normal" | "italic"; weight: 600 | 400 }[] = [];
  if (sans) fonts.push({ name: "Geist", data: sans, style: "normal", weight: 600 });
  if (serif) fonts.push({ name: "Instrument Serif", data: serif, style: "italic", weight: 400 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: INK,
          color: PAPER,
          fontFamily: "Geist",
          overflow: "hidden",
        }}
      >
        {/* rising sun with a soft halo */}
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: -250,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: ACCENT,
            boxShadow: "0 0 120px 40px rgba(255,92,40,0.32)",
          }}
        />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 90, height: 1, background: "rgba(237,234,226,0.14)" }} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 90,
            background: "#060709",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            paddingRight: 140,
            paddingTop: 14,
            gap: 8,
          }}
        >
          {[300, 220, 150, 90].map((w, i) => (
            <div key={w} style={{ width: w, height: 4, borderRadius: 4, background: ACCENT, opacity: 0.8 - i * 0.16, marginRight: (300 - w) / 2 }} />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: "100%", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <OgMark size={44} bg={INK} fg={PAPER} accent={ACCENT} />
            <span style={{ fontSize: 34, letterSpacing: -1.2 }}>InboxAgent</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 54 }}>
            <span style={{ fontSize: 112, lineHeight: 0.95, letterSpacing: -6 }}>Wake up to</span>
            <span
              style={{
                fontSize: 132,
                lineHeight: 1,
                color: ACCENT,
                fontFamily: serif ? "Instrument Serif" : "Geist",
                fontStyle: serif ? "italic" : "normal",
                letterSpacing: -3,
              }}
            >
              inbox zero.
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 30, fontSize: 26, color: "rgba(237,234,226,0.7)" }}>
            <span>The AI support agent that works the night shift.</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
