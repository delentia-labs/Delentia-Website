import { ogCard, OG_SIZE } from "@/lib/og-card"

export const alt = "Delentia OS and Hermes Agent | Delentia Labs"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OgImage() {
  return ogCard("Delentia OS and Hermes Agent", "What each has, what each does not, read from their own pages.", "/compare/delentia-vs-hermes-agent")
}
