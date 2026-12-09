import type { Metadata } from "next"
import { PageShell, PageHero, ButtonLink } from "@/components/site/page-parts"

// Round 120M: the not-found page on the shared parts. The route does not know the reader's language, so
// it says the one thing it needs to in both. Links go to pages that exist.
export const metadata: Metadata = { title: "Page not found | Delentia Labs", robots: { index: false } }

export default function NotFound() {
  return (
    <PageShell locale="en">
      <PageHero
        locale="en"
        title="This page does not exist"
        lead={<>The address may be old or mistyped. <span lang="th" className="font-thai">ไม่พบหน้านี้ ที่อยู่อาจเก่าหรือพิมพ์ผิด</span></>}
      >
        <div className="st-actions">
          <ButtonLink locale="en" href="/en" primary>Home</ButtonLink>
          <ButtonLink locale="en" href="/en/products">What you can install</ButtonLink>
          <ButtonLink locale="en" href="/en/benchmark">What is measured</ButtonLink>
        </div>
      </PageHero>
    </PageShell>
  )
}
