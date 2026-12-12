import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/schema"
import { SITE_URL } from "@/lib/site-config"
import { FAQ, FAQ_LINKS } from "@/lib/faq-copy"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120Q (2026-12-12): rewritten from lib/faq-copy.ts. The page and its structured data come from the same list. The old client page is
// archived in _archive/unused-routes/faq-2026-12-12.

export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Frequently asked questions",
    "คำถามที่พบบ่อย",
    "What Delentia OS is, how it decides what may happen, what is measured and what is not, and how to install it.",
    "Delentia OS คืออะไร ตัดสินอย่างไรว่าอะไรเกิดขึ้นได้ อะไรวัดแล้วและอะไรยังไม่ได้วัด และติดตั้งอย่างไร",
    "/faq",
    ["Delentia OS FAQ", "AI agent runtime", "FDIA", "agent approval"]
  )
}

const COPY = {
  en: {
    title: "Frequently asked questions",
    lead: "Short answers that match what the code does today. Where a number matters, the evidence is linked.",
    more: "Read more",
    links: [
      { href: FAQ_LINKS.both, label: "Both directions: every way in, and the evidence" },
      { href: FAQ_LINKS.benchmark, label: "What is measured, and what is not" },
      { href: FAQ_LINKS.corrections, label: "Corrections" },
      { href: FAQ_LINKS.limits, label: "Known limitations (GitHub)" },
      { href: FAQ_LINKS.security, label: "SECURITY.md (GitHub)" },
    ],
  },
  th: {
    title: "คำถามที่พบบ่อย",
    lead: "คำตอบสั้น ๆ ที่ตรงกับสิ่งที่โค้ดทำอยู่วันนี้ ตัวเลขที่สำคัญมีลิงก์ไปยังหลักฐาน",
    more: "อ่านต่อ",
    links: [
      { href: FAQ_LINKS.both, label: "ทั้งสองทิศทาง: ทุกช่องทางเข้าและหลักฐาน" },
      { href: FAQ_LINKS.benchmark, label: "อะไรวัดแล้ว และอะไรยังไม่ได้วัด" },
      { href: FAQ_LINKS.corrections, label: "การแก้ไขข้อมูล" },
      { href: FAQ_LINKS.limits, label: "ข้อจำกัดที่รู้อยู่ (GitHub)" },
      { href: FAQ_LINKS.security, label: "SECURITY.md (GitHub)" },
    ],
  },
}

export default async function FAQPage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const t = COPY[locale]
  const c = thc(locale)
  const prefix = locale === "th" ? "/th" : "/en"
  const faqSchema = getFAQSchema(FAQ.flatMap((g) => g.items.map((i) => ({ question: i.q[locale], answer: i.a[locale] }))))
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: `${SITE_URL}${prefix}` },
    { name: locale === "th" ? "คำถามที่พบบ่อย" : "FAQ", url: `${SITE_URL}${prefix}/faq` },
  ])

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageShell locale={locale}>
        <PageHero locale={locale} title={t.title} lead={t.lead} />
        {FAQ.map((g) => (
          <Section key={g.id} locale={locale} id={g.id} title={g.title[locale]}>
            <div className="st-faq">
              {g.items.map((i) => (
                <details key={i.q.en}>
                  <summary className={c}>{i.q[locale]}</summary>
                  <p className={c}>{i.a[locale]}</p>
                </details>
              ))}
            </div>
          </Section>
        ))}
        <Section locale={locale} id="more" title={t.more}>
          <ul className="st-list">
            {t.links.map((l) => (
              <li key={l.href} className={c}>
                {l.href.startsWith("http")
                  ? <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                  : <a href={localeHref(locale, l.href)}>{l.label}</a>}
              </li>
            ))}
          </ul>
          <div className="st-actions">
            <ButtonLink locale={locale} href={localeHref(locale, "/both-directions")} primary>{t.links[0].label}</ButtonLink>
          </div>
        </Section>
      </PageShell>
    </>
  )
}
