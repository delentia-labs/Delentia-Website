import { ogCard, OG_SIZE } from "@/lib/og-card"

// Round 120M (item 10): the previous card said "Public SDK + Enterprise Snapshot" and "Intent-Centric
// AI OS"; it now uses the site's one share-card template.
export const alt = "About Delentia Labs: an independent research project by one founder"
export const size = OG_SIZE
export const contentType = "image/png"

export default function OgImage() {
  return ogCard("One founder, building in the open", "Delentia Labs is an independent research project by Ittirit Saengow, an architect from Khlong Toei, Bangkok.", "/about")
}
