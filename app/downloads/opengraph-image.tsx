import { ogCard, OG_SIZE } from "@/lib/og-card"

export const alt = "Download Delentia OS | Delentia Labs"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OgImage() {
  return ogCard("Download Delentia OS", "A self-hosted AI agent runtime. Free, open source, runs on your own computer.", "/downloads")
}
