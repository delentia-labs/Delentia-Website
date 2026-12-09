import { ogCard, OG_SIZE } from "@/lib/og-card"

export const alt = "How Delentia OS is put together | Delentia Labs"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OgImage() {
  return ogCard("How Delentia OS is put together", "One agent loop, eight steps in every episode, and how far each step is built.", "/architecture")
}
