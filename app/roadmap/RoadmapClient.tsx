"use client"

import { usePathname } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { roadmapData } from "@/components/sections/roadmap-section"
import { getLocaleFromPathname } from "@/lib/i18n"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120N (P1): the roadmap on the shared parts. The phases are the same data as before
// (components/sections/roadmap-section.tsx, rewritten honestly in Round 87); the page around them used to
// describe its own card design to the reader and linked to the retired research archive.
const STATE = {
  en: { done: "Done", "in-progress": "Now", planned: "Planned" },
  th: { done: "เสร็จแล้ว", "in-progress": "กำลังทำ", planned: "วางแผนไว้" },
}

export default function RoadmapClient() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const locale: Locale = (getLocaleFromPathname(pathname) || language) === "th" ? "th" : "en"
  const isTh = locale === "th"
  const c = thc(locale)
  const phases = roadmapData[locale]

  return (
    <PageShell locale={locale}>
      <PageHero
        locale={locale}
        title={isTh ? "แผนงาน" : "Roadmap"}
        lead={isTh
          ? "สิ่งที่ทำเสร็จแล้ว สิ่งที่กำลังทำ และสิ่งที่วางแผนไว้ ไม่มีวันที่สัญญา เพราะงานนี้ทำโดยคนคนเดียว"
          : "What is done, what is being done now, and what is planned. There are no promised dates: one person does this work."}
      >
        <div className="st-actions">
          <ButtonLink locale={locale} href={localeHref(locale, "/changelog")}>{isTh ? "ประวัติการเปลี่ยนแปลง" : "Changelog"}</ButtonLink>
          <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")}>{isTh ? "อะไรวัดแล้ว" : "What is measured"}</ButtonLink>
        </div>
      </PageHero>

      <Section locale={locale} id="phases" title={isTh ? "ทีละช่วง" : "Phase by phase"}>
        <ol className="st-log">
          {phases.map((p, i) => (
            <li key={p.phase} aria-current={p.status === "in-progress" ? "step" : undefined}>
              <span className="st-log-seq">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className={c}>{p.title}</h3>
                <p className={`st-log-meta ${c}`}>{STATE[locale][p.status]}</p>
                <p className={c}>{p.summary}</p>
                <ul className="st-list">{p.tasks.map((x) => <li key={x} className={c}>{x}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </PageShell>
  )
}
