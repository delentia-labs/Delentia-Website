"use client"

import { usePathname } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { buildContactHref } from "@/lib/funnel"
import { getLocaleFromPathname } from "@/lib/i18n"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 87 (claims review). This page used to list five subscription tiers, three "enterprise product suites"
// with SOC2 / blockchain / on-premise / custom-SLA lines, a SignedAI per-review price list ($0.10 to $5.00 for
// 1 to 8 "HexaCore" models) and a comparison table of three products. None of that is sold or exists:
// there is no billing, no hosted service, no SOC2 report, no blockchain and no per-review API. What exists is an
// open-source runtime and design-partner pilots by invitation. This page says that, and lists what is NOT available.

type Row = { en: string; th: string }

const todayEn: Row[] = [
  { en: "The agent runtime, installed with pip install delentia-os (Apache-2.0)", th: "รันไทม์ของ agent ติดตั้งด้วย pip install delentia-os (Apache-2.0)" },
  { en: "A model-free demo: delentia demo run compare --scripted", th: "เดโมที่ไม่ต้องมีโมเดล: delentia demo run compare --scripted" },
  { en: "A safety gate before each tool call, with human-signed approvals for risky actions", th: "ด่านความปลอดภัยก่อนเรียกเครื่องมือทุกครั้ง และต้องมีมนุษย์ลงนามสำหรับการกระทำที่เสี่ยง" },
  { en: "A hash-chained, signed audit log you can verify on your own machine", th: "บันทึกตรวจสอบแบบ hash-chain ที่ลงนาม ตรวจสอบได้บนเครื่องของคุณเอง" },
  { en: "A policy you write in plain sentences; the tool shows what it understood before saving", th: "นโยบายที่เขียนเป็นประโยคธรรมดา ระบบแสดงสิ่งที่เข้าใจให้ดูก่อนบันทึก" },
]

const notAvailable: Row[] = [
  { en: "A hosted Delentia service, accounts, credits or billing", th: "บริการ Delentia แบบโฮสต์ บัญชีผู้ใช้ เครดิต หรือการเรียกเก็บเงิน" },
  { en: "An uptime promise or any SLA", th: "สัญญา uptime หรือ SLA ใด ๆ" },
  { en: "A SOC 2 report or any compliance certificate", th: "รายงาน SOC 2 หรือใบรับรองมาตรฐานใด ๆ" },
  { en: "A per-review verification API or a multi-model consensus service", th: "API ตรวจสอบแบบคิดราคาต่อครั้ง หรือบริการฉันทามติหลายโมเดล" },
  { en: "Enterprise customers. There are none yet", th: "ลูกค้าองค์กร ตอนนี้ยังไม่มี" },
]

const faq: { q: Row; a: Row }[] = [
  {
    q: { en: "Is Delentia free?", th: "Delentia ฟรีไหม" },
    a: {
      en: "The runtime is open source (Apache-2.0) and free to install and run. You pay your own model provider if you use one; with a local model you pay nothing.",
      th: "รันไทม์เป็นโอเพนซอร์ส (Apache-2.0) ติดตั้งและรันได้ฟรี หากใช้ผู้ให้บริการโมเดลก็จ่ายให้ผู้ให้บริการนั้นเอง ถ้าใช้โมเดลในเครื่องก็ไม่เสียอะไร",
    },
  },
  {
    q: { en: "What is a design-partner pilot?", th: "Pilot กับ design partner คืออะไร" },
    a: {
      en: "We set Delentia up with you on one real workflow, write the pass rule before the first run, measure it against a plain agent, and report the result per workflow, failures included. We publish it only with your permission. There is no fee for the first partners.",
      th: "เราตั้งค่า Delentia ร่วมกับคุณบนงานจริงหนึ่งงาน เขียนเกณฑ์ผ่านก่อนรันครั้งแรก วัดเทียบกับ agent ธรรมดา และรายงานผลแยกตามงาน รวมที่ล้มเหลว เผยแพร่เมื่อคุณอนุญาตเท่านั้น พาร์ตเนอร์กลุ่มแรกไม่มีค่าใช้จ่าย",
    },
  },
  {
    q: { en: "Can I run it on-premise or sign a custom SLA?", th: "ติดตั้งในองค์กรหรือทำ SLA เฉพาะได้ไหม" },
    a: {
      en: "You can run the open-source runtime on your own machines today. There is no managed deployment and no SLA offered. Talk to the founder if you need either; we will say plainly whether we can help.",
      th: "คุณรันรันไทม์โอเพนซอร์สบนเครื่องของคุณเองได้ตอนนี้ แต่ยังไม่มีบริการติดตั้งให้และไม่มี SLA หากต้องการอย่างใดอย่างหนึ่ง คุยกับผู้ก่อตั้งได้ เราจะบอกตรง ๆ ว่าช่วยได้หรือไม่",
    },
  },
]

export default function PricingPage() {
  const { language } = useLanguage()
  const pathname = usePathname()
  const locale: Locale = (getLocaleFromPathname(pathname) || language) === "th" ? "th" : "en"
  const isTh = locale === "th"
  const c = thc(locale)
  const contactHref = buildContactHref(locale, "pricing:pilot")

  // Round 120N (P1): same words, on the shared parts. The hosted-service waitlist link is gone: sign-up is
  // closed and nothing is stored, so the button opens the Follow dialog instead.
  return (
    <PageShell locale={locale}>
      <PageHero
        locale={locale}
        title={isTh ? "ไม่มีแพ็กเกจราคา เพราะยังไม่มีบริการให้ขาย" : "There are no price plans. There is no service to sell yet."}
        lead={isTh
          ? "Delentia เป็นโอเพนซอร์สที่พัฒนาโดยคนคนเดียว ใช้ได้ฟรีบนเครื่องของคุณ ตอนนี้เรากำลังหา design partner กลุ่มแรก หน้านี้บอกว่ามีอะไรให้ใช้ และอะไรที่ยังไม่มี"
          : "Delentia is open source, built by one person, and free to run on your own machine. We are looking for the first design partners. This page says what you can use and what does not exist."}
      >
        <div className="st-actions">
          <ButtonLink locale={locale} href={localeHref(locale, "/downloads")} primary>{isTh ? "ดาวน์โหลด" : "Download"}</ButtonLink>
          <ButtonLink locale={locale} href={contactHref}>{isTh ? "คุยกับผู้ก่อตั้ง" : "Talk to the founder"}</ButtonLink>
        </div>
      </PageHero>

      <Section locale={locale} id="now" title={isTh ? "ใช้ได้ตอนนี้ และยังไม่มี" : "Available now, and not available"}>
        <div className="sg-grid2">
          <div>
            <h3 className={c}>{isTh ? "ใช้ได้ตอนนี้ (ฟรี)" : "Available now (free)"}</h3>
            <ul className="st-list">{todayEn.map((row) => <li key={row.en} className={c}>{isTh ? row.th : row.en}</li>)}</ul>
          </div>
          <div>
            <h3 className={c}>{isTh ? "ยังไม่มี" : "Not available"}</h3>
            <ul className="st-list">{notAvailable.map((row) => <li key={row.en} className={c}>{isTh ? row.th : row.en}</li>)}</ul>
            <p className={`sg-more ${c}`}>
              <a href="?follow=1" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event("open-waitlist")) }}>
                {isTh ? "ติดตามการออกรุ่น" : "Follow the releases"}
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section locale={locale} id="questions" title={isTh ? "คำถามที่พบบ่อย" : "Questions"}>
        <dl className="st-qa">
          {faq.map((item) => (
            <div key={item.q.en}>
              <dt className={c}>{isTh ? item.q.th : item.q.en}</dt>
              <dd className={c}>{isTh ? item.a.th : item.a.en}</dd>
            </div>
          ))}
        </dl>
        <div className="st-actions">
          <ButtonLink locale={locale} href={contactHref} primary>{isTh ? "คุยกับผู้ก่อตั้ง" : "Talk to the founder"}</ButtonLink>
        </div>
      </Section>
    </PageShell>
  )
}
