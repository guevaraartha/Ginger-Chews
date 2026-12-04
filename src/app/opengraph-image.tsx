import { ImageResponse } from "next/og";
import { en } from "@/content/en";

export const alt = en.meta.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
  cream: "#F4EBDD",
  ginger: "#9A6037",
  forest: "#344B35",
  beige: "#DCC7A5",
  charcoal: "#292820",
};

/** Loads Cormorant Garamond (TTF) from Google Fonts at build time; falls back to the default font. */
async function loadSerif(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&display=swap",
    ).then((res) => res.text());
    const url = css.match(/src:\s*url\((https:[^)]+)\)\s*format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const serif = await loadSerif();
  const claims = en.features.items.map((f) => f.title).join("  ·  ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: colors.cream,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ginger-slice rings motif */}
        <div
          style={{ position: "absolute", right: -170, top: 5, width: 620, height: 620, display: "flex" }}
        >
          {[620, 470, 330, 200].map((d, i) => (
            <div
              key={d}
              style={{
                position: "absolute",
                width: d,
                height: d,
                left: (620 - d) / 2,
                top: (620 - d) / 2,
                borderRadius: 9999,
                border: `${i === 1 ? 3 : 2}px solid ${i === 1 ? colors.ginger : colors.beige}`,
                background: i === 3 ? colors.ginger : "transparent",
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
            width: 900,
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: serif ? "Cormorant" : undefined,
              fontSize: 40,
              fontWeight: 600,
              color: colors.charcoal,
            }}
          >
            Jawa Ginger Chews
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: serif ? "Cormorant" : undefined,
              fontSize: 84,
              lineHeight: 1.02,
              fontWeight: 600,
              color: colors.charcoal,
              letterSpacing: -1,
            }}
          >
            {en.hero.headline}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: colors.forest }}>{claims}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: serif ? [{ name: "Cormorant", data: serif, weight: 600, style: "normal" }] : undefined,
    },
  );
}
