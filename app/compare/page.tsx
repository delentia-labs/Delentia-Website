import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { getBreadcrumbSchema } from "@/lib/schema"
import { SITE_URL } from "@/lib/site-config"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120P (website item 8, the owner's decision 2026-12-11). This hub used to list four method comparisons
// with withdrawn wording ("mathematically guaranteed", "Hallucination Prevention", "74%") and an
// "enterprise buyer" framing. Those pages are archived in _archive/unused-routes/compare-2026-12-11 and
// their addresses redirect here. The hub lists only comparisons whose every row has a source for both
// sides and was approved by the owner.

export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Comparisons",
    "เปรียบเทียบ",
    "Delentia OS next to other agent software, row by row, with a source for both sides. Not benchmarks: nothing here has been measured on the same tasks.",
    "Delentia OS เทียบกับซอฟต์แวร์ agent ตัวอื่น ทีละแถว พร้อมแหล่งอ้างทั้งสองฝั่ง ไม่ใช่การวัดผล ยังไม่มีอะไรถูกวัดบนงานเดียวกัน",
    "/compare",
    ["Delentia OS comparison", "Hermes Agent", "AI agent runtime"]
  )
}

const COMPARISONS = [
  {
    slug: "/compare/delentia-vs-hermes-agent",
    title: { en: "Delentia OS and Hermes Agent", th: "Delentia OS กับ Hermes Agent" },
    lead: {
      en: "What each has and does not have, row by row, with a source for both sides. Hermes facts read on 2026-12-09.",
      th: "แต่ละตัวมีอะไรและไม่มีอะไร ทีละแถว พร้อมแหล่งอ้างทั้งสองฝั่ง ข้อมูลฝั่ง Hermes อ่านเมื่อ 2026-12-09",
    },
  },
  {
    slug: "/compare/delentia-vs-openclaw",
    title: { en: "Delentia OS and OpenClaw", th: "Delentia OS กับ OpenClaw" },
    lead: {
      en: "The same kind of table for OpenClaw, a widely used open-source personal agent. OpenClaw facts read on 2026-12-11.",
      th: "ตารางแบบเดียวกันสำหรับ OpenClaw agent ส่วนตัวแบบโอเพนซอร์สที่มีคนใช้มาก ข้อมูลฝั่ง OpenClaw อ่านเมื่อ 2026-12-11",
    },
  },
]

const COPY = {
  en: {
    title: "Comparisons",
    lead: "Delentia OS next to other agent software, one table per comparison. Every row names a source for both sides and the date it was read. None of this is a benchmark: the two sides have not been run on the same tasks.",
    listT: "Read a comparison",
    open: "Open",
    rulesT: "How these pages are written",
    rules: [
      "A row says what each side has. It never says better, unless a measurement in the same conditions shows it.",
      "The other side's row comes from its own documentation, read on the date shown. When we could not confirm something, the row says so.",
      "More comparisons are added only after every row has a source.",
    ],
    measured: "What is measured, and what is not yet",
  },
  th: {
    title: "เปรียบเทียบ",
    lead: "Delentia OS เทียบกับซอฟต์แวร์ agent ตัวอื่น หนึ่งตารางต่อหนึ่งคู่ ทุกแถวมีแหล่งอ้างทั้งสองฝั่งและวันที่อ่าน ทั้งหมดนี้ไม่ใช่การวัดผล ทั้งสองฝั่งยังไม่เคยถูกรันบนงานเดียวกัน",
    listT: "อ่านการเปรียบเทียบ",
    open: "เปิด",
    rulesT: "หน้าเหล่านี้เขียนอย่างไร",
    rules: [
      "แต่ละแถวบอกว่าแต่ละฝั่งมีอะไร ไม่เขียนว่าดีกว่า เว้นแต่มีการวัดในเงื่อนไขเดียวกันรองรับ",
      "ข้อมูลของอีกฝั่งมาจากเอกสารของเขาเอง อ่านในวันที่ระบุ ถ้ายืนยันไม่ได้ แถวนั้นจะบอกไว้",
      "จะเพิ่มการเปรียบเทียบใหม่ก็ต่อเมื่อทุกแถวมีแหล่งอ้างแล้ว",
    ],
    measured: "อะไรวัดแล้ว และอะไรยังไม่ได้วัด",
  },
}

export default async function ComparePage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const t = COPY[locale]
  const c = thc(locale)
  const prefix = locale === "th" ? "/th" : "/en"

  const compareSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Comparisons — Delentia Labs",
    url: `${SITE_URL}${prefix}/compare`,
    hasPart: COMPARISONS.map((x) => ({ "@type": "WebPage", name: x.title.en, url: `${SITE_URL}${prefix}${x.slug}` })),
  }
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: `${SITE_URL}${prefix}` },
    { name: "Compare", url: `${SITE_URL}${prefix}/compare` },
  ])

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(compareSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageShell locale={locale}>
        <PageHero locale={locale} title={t.title} lead={t.lead} />
        <Section locale={locale} id="list" title={t.listT}>
          {COMPARISONS.map((x) => (
            <div key={x.slug}>
              <h3 className={c}>{x.title[locale]}</h3>
              <p className={c}>{x.lead[locale]}</p>
              <div className="st-actions">
                <ButtonLink locale={locale} href={localeHref(locale, x.slug)} primary>{t.open}: {x.title[locale]}</ButtonLink>
              </div>
            </div>
          ))}
        </Section>
        <Section locale={locale} id="rules" title={t.rulesT}>
          <ul>
            {t.rules.map((r) => <li key={r} className={c}>{r}</li>)}
          </ul>
          <div className="st-actions">
            <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")}>{t.measured}</ButtonLink>
          </div>
        </Section>
      </PageShell>
    </>
  )
}
