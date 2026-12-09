import { ogCard, OG_SIZE } from "@/lib/og-card"

export const alt = "What you can install and use today | Delentia Labs"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OgImage() {
  return ogCard("What you can install and use today", "Three open-source pieces: the Delentia OS agent runtime, Delentia Guard and the Delentia MCP connector.", "/products")
}
