import { ogCard, OG_SIZE } from "@/lib/og-card"

export const alt = "What we have measured | Delentia Labs"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OgImage() {
  return ogCard("What we have measured", "Every number with how it was measured, why it is weaker than it looks, and where the evidence is.", "/benchmark")
}
