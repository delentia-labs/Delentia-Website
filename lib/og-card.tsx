import { ImageResponse } from "next/og"

// Round 120M (item 10): one share-card template for the pages rebuilt in this round, in the Desk's
// palette (dark ink, one leaf green) with the page's own title. English only: the route that draws the
// card is the same for /en and /th (the middleware rewrites the locale away), and no Thai font file ships
// with the site for the image renderer.
export const OG_SIZE = { width: 1200, height: 630 }

export function ogCard(title: string, lead: string, path: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          background: "#0e1611", padding: "56px 72px", fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#80c961", display: "flex", alignItems: "center", justifyContent: "center", color: "#0e1611", fontSize: 22, fontWeight: 700 }}>D</div>
          <span style={{ fontSize: 22, color: "#93a88f" }}>Delentia Labs</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ fontSize: 62, lineHeight: 1.08, color: "#e4eedd", fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</div>
          <div style={{ fontSize: 26, lineHeight: 1.45, color: "#93a88f" }}>{lead}</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {/* a short hand-drawn stroke, the site's signature line */}
          <svg width="260" height="40" viewBox="0 0 260 40">
            <path d="M4 28 C 40 6, 70 36, 104 20 S 160 4, 196 22 Q 222 34, 252 10" stroke="#80c961" strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
          <span style={{ fontSize: 20, color: "#93a88f" }}>{`delentia.com${path}`}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  )
}
