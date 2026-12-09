import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/schema"
import { getRequestLocale } from "@/lib/request-locale"
import {
  SITE_ALGORITHM_COUNT, SITE_PUBLIC_SDK_COVERAGE, SITE_PUBLIC_SDK_RUN_DATE, SITE_PUBLIC_SDK_RUN_ID,
  SITE_PUBLIC_SDK_RUN_URL, SITE_PUBLIC_SDK_TESTS, SOCIAL_LINKS,
} from "@/lib/site-config"
import { PageShell, PageHero, Section, Stat, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120M (items 3 and 5); shortened in a second pass, see the note above COPY. Removed, because they described things that do not exist or were not measured:
// the stats bar ("10 Layers", "7 Genomes", "Enterprise Runtime 52", "Benchmark Hallucination"), the
// "Proof layer" cards, the "7 Genome System", the evolution timeline, the "For enterprise buyers" lanes,
// and the line that called the public test count a "private enterprise snapshot". The previous page is
// in git history.

// Force fresh server render on every navigation so x-locale header is always read.
export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "About Delentia Labs: an independent research project by one founder",
    "เกี่ยวกับ Delentia Labs: โปรเจกต์วิจัยอิสระของผู้ก่อตั้งหนึ่งคน",
    "Delentia Labs is an independent research project by Ittirit Saengow, from Khlong Toei, Bangkok, who builds Delentia OS by directing AI coding assistants. The story, the ideas behind it, and what is built.",
    "Delentia Labs เป็นโปรเจกต์วิจัยอิสระของอิทธิฤทธิ์ แซ่โง้ว ผู้ก่อตั้งจากคลองเตย กรุงเทพฯ ผู้สร้าง Delentia OS ด้วยการกำกับผู้ช่วยเขียนโค้ด AI เรื่องราว แนวคิดเบื้องหลัง และสิ่งที่สร้างแล้ว",
    "/about",
    ["Delentia Labs", "Ittirit Saengow", "FDIA", "AI agent runtime", "Thailand"]
  )
}

const CPI = "https://github.com/delentia-labs/Delentia-OS/blob/main/docs/public/CURRENT_PUBLIC_INFORMATION_"
const STATUS = "https://github.com/delentia-labs/Delentia-OS/blob/main/docs/release/RELEASE_LEVELS.md"

// Round 120M, second pass (owner, 2026-12-09: shorter, and every line from a real document). Sources:
// - Delentia-OS docs/public/CURRENT_PUBLIC_INFORMATION_{EN,TH}.md: the definition the creator confirmed on
//   22 October 2026, the brand line he approved on 29 November 2026, the two dates and the two questions,
//   and what remains to be tested.
// - /genome/architect on this site: his own account of where he grew up, his studies and his businesses.
// Removed from the first pass because no document holds them: the "AI is not the hero" quote, the
// five-chapter story (its date 2025-06-25 contradicts the confirmed 28 June 2025), "what the background
// brought" and the five beliefs.
const COPY = {
  en: {
    title: "One founder, building in the open",
    lead: "Delentia OS is an open-source project developing a self-hosted, intent-centric AI agent runtime. It is experimental: the code is public and it runs, supervised, on its creator's machine.",
    brand: "AI may propose the future. The Architect governs what is allowed to become reality.",
    brandBy: "The brand line Ittirit Saengow approved, 29 November 2026",
    whoT: "Who builds it",
    who: "Ittirit Saengow grew up in a flat community in Khlong Toei, Bangkok, studied at a Faculty of Architecture, and ran four businesses before this project. He does not write code: he builds Delentia by directing AI coding assistants and checking their work with tests. These are his own account.",
    whoMore: "His story in his own words",
    qT: "The questions behind it",
    q: [
      { when: "28 June 2025", t: "What is the future?", p: "The project began, with the FDIA Equation and RCT-7 Thinking, on paper and in conversations with ordinary AI chat. FDIA started from this question and his view that people shape their futures through data, experience, intent and action." },
      { when: "Later", t: "How can AI work our way while people keep the decisions?", p: "He then asked how AI could work through a process and an intent we design, while humans keep authority over what it does." },
      { when: "11 August 2025", t: "A commitment", p: "A separate personal turning point, and the commitment to finish this work." },
    ],
    qNote: "The dates are the creator's own account, distinct from publication timestamps.",
    nowT: "Where it stands",
    algoT: "algorithms in the open-source runtime",
    algoP: "Each is a module with its own tests.",
    algoSrc: "Delentia OS repository",
    testsT: "tests pass in the public CI",
    testsP: `Python 3.12, ${SITE_PUBLIC_SDK_COVERAGE} line coverage. Scoped engineering evidence, not a safety certification.`,
    testsSrc: `CI run ${SITE_PUBLIC_SDK_RUN_ID}, ${SITE_PUBLIC_SDK_RUN_DATE}`,
    todoT: "Still to be tested",
    todo: [
      "How it does with a capable model, against baselines.",
      "Whether RCT-7 and the FDIA score help, measured by removing them.",
      "Installation and evidence checked by someone outside the project.",
    ],
    src: "Source: Current public information",
    status: "Status of each capability",
    contact: "Contact",
  },
  th: {
    title: "ผู้ก่อตั้งหนึ่งคน สร้างอย่างเปิดเผย",
    lead: "Delentia OS คือโครงการโอเพนซอร์สสำหรับพัฒนา AI agent runtime แบบ self-hosted ที่ยึดเจตนาของผู้ใช้เป็นศูนย์กลาง ปัจจุบันเป็นงานเชิงทดลอง มีโค้ดสาธารณะ และใช้งานภายใต้การดูแลบนเครื่องของผู้สร้าง",
    brand: "AI เสนออนาคตได้ แต่มนุษย์เป็นผู้กำหนดว่าอนาคตใดได้รับอนุญาตให้เกิดขึ้นจริง",
    brandBy: "ประโยคแบรนด์ที่อิทธิฤทธิ์ แซ่โง้ว อนุมัติ 29 พฤศจิกายน 2569 (2026)",
    whoT: "ใครเป็นคนสร้าง",
    who: "อิทธิฤทธิ์ แซ่โง้ว เติบโตในชุมชนแฟลตคลองเตย กรุงเทพฯ เรียนที่คณะสถาปัตยกรรมศาสตร์ และทำธุรกิจของตัวเอง 4 อย่างก่อนโปรเจกต์นี้ เขาเขียนโค้ดไม่เป็น แต่สร้าง Delentia ด้วยการสั่งงานผู้ช่วยเขียนโค้ด AI และตรวจงานด้วยชุดทดสอบ ข้อมูลส่วนตัวเหล่านี้เป็นคำบอกเล่าของเขาเอง",
    whoMore: "เรื่องราวด้วยคำของเขาเอง",
    qT: "สร้างขึ้นจากคำถามอะไร",
    q: [
      { when: "28 มิถุนายน 2568 (2025)", t: "อนาคตคืออะไร?", p: "โครงการ รวมทั้ง FDIA Equation และ RCT 7 Thinking เริ่มจากหน้ากระดาษและการสนทนากับ AI ทั่วไป กรอบ FDIA เริ่มจากคำถามนี้ และความเชื่อว่ามนุษย์ออกแบบอนาคตผ่านข้อมูล ประสบการณ์ เจตนา และการลงมือ" },
      { when: "ต่อมา", t: "ถ้าอยากให้ AI ทำงานตามวิธีคิดของเรา โดยมนุษย์ยังควบคุมได้?", p: "ถ้าอยากให้ AI ทำงานตามวิธีคิดและเจตนาที่เราออกแบบ โดยมนุษย์ยังควบคุมการกระทำของมันได้ จะสร้างระบบเช่นนั้นอย่างไร" },
      { when: "11 สิงหาคม 2568 (2025)", t: "คำมั่น", p: "จุดเปลี่ยนและคำมั่นที่จะทำงานนี้ให้สำเร็จ แยกจากวันเริ่มต้น 28 มิถุนายน" },
    ],
    qNote: "วันที่เหล่านี้เป็นคำยืนยันของผู้สร้าง แยกจากวันที่เผยแพร่",
    nowT: "ตอนนี้อยู่ตรงไหน",
    algoT: "อัลกอริทึมในรันไทม์โอเพนซอร์ส",
    algoP: "แต่ละตัวเป็นโมดูลที่มีชุดทดสอบของตัวเอง",
    algoSrc: "repository ของ Delentia OS",
    testsT: "ชุดทดสอบที่ผ่านใน CI สาธารณะ",
    testsP: `Python 3.12 ครอบคลุมโค้ด ${SITE_PUBLIC_SDK_COVERAGE} เป็นหลักฐานในขอบเขตที่รายงาน ไม่ใช่การรับรองความปลอดภัยทั้งระบบ`,
    testsSrc: `CI run ${SITE_PUBLIC_SDK_RUN_ID} วันที่ ${SITE_PUBLIC_SDK_RUN_DATE}`,
    todoT: "ยังต้องทดสอบ",
    todo: [
      "ผลกับโมเดลที่เก่งพอ เทียบกับ baseline",
      "RCT-7 และคะแนน FDIA ช่วยจริงหรือไม่ โดยวัดแบบถอดออก",
      "การติดตั้งและหลักฐานที่คนนอกโครงการตรวจ",
    ],
    src: "ที่มา: ข้อมูลปัจจุบันของ Delentia",
    status: "สถานะรายความสามารถ",
    contact: "ติดต่อ",
  },
}

export default async function AboutPage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const isTh = locale === "th"
  const t = COPY[locale]
  const c = thc(locale)

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ittirit Saengow",
    alternateName: "อิทธิฤทธิ์ แซ่โง้ว",
    jobTitle: "Founder and architect",
    description: "Founder and architect from Khlong Toei, Bangkok. Does not write code; builds Delentia by directing AI coding assistants. Creator of the FDIA equation and the RCT-7 framework.",
    url: "https://delentia.com/about",
    sameAs: ["https://github.com/ittirit720", "https://github.com/delentia-labs", "https://www.linkedin.com/in/ittirit-saengow/"],
    affiliation: { "@type": "Organization", name: "Delentia Labs", url: "https://delentia.com" },
  }
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: isTh ? "หน้าหลัก" : "Home", url: `https://delentia.com/${locale}` },
    { name: isTh ? "เกี่ยวกับ" : "About", url: `https://delentia.com/${locale}/about` },
  ])
  const orgSchema = getOrganizationSchema(locale)

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <PageShell locale={locale}>
        <PageHero locale={locale} title={t.title} lead={t.lead}>
          <figure className="st-quote">
            <blockquote className={c}>{t.brand}</blockquote>
            <figcaption className={c}>{t.brandBy}</figcaption>
          </figure>
        </PageHero>

        <Section locale={locale} id="who" title={t.whoT} lead={t.who}>
          <p className="sg-more"><a href={localeHref(locale, "/genome/architect")} className={c}>{t.whoMore}</a></p>
        </Section>

        <Section locale={locale} id="questions" title={t.qT}>
          <ol className="st-steps st-story">
            {t.q.map((q) => (
              <li key={q.t}>
                <span className={`st-step-name ${c}`}>{q.t}</span>
                <p className={c}>{q.p}</p>
                <span className={`st-step-state ${c}`}>{q.when}</span>
              </li>
            ))}
          </ol>
          <p className={`sg-note ${c}`}>{t.qNote} <a className="st-cite" href={`${CPI}${isTh ? "TH" : "EN"}.md`} target="_blank" rel="noopener noreferrer">{t.src}</a></p>
        </Section>

        <Section locale={locale} id="today" title={t.nowT}>
          <div className="sg-grid2">
            <Stat locale={locale} value={String(SITE_ALGORITHM_COUNT)} title={t.algoT} source={t.algoSrc} href={SOCIAL_LINKS.platformGithub}>
              {t.algoP}
            </Stat>
            <Stat locale={locale} value={SITE_PUBLIC_SDK_TESTS.toLocaleString("en-US")} title={t.testsT} source={t.testsSrc} href={SITE_PUBLIC_SDK_RUN_URL}>
              {t.testsP}
            </Stat>
            <div>
              <h3 className={c}>{t.todoT}</h3>
              <ul className="st-list">{t.todo.map((x) => <li key={x} className={c}>{x}</li>)}</ul>
              <span className={`st-src ${c}`}><a href={`${CPI}${isTh ? "TH" : "EN"}.md`} target="_blank" rel="noopener noreferrer">{t.src}</a></span>
            </div>
            <div>
              <h3 className={c}>{t.status}</h3>
              <p className={c}>{isTh ? "สถานะของแต่ละความสามารถ ตั้งแต่สร้างแล้วจนถึงยังไม่ได้สร้าง" : "Each capability, from built to not built yet."}</p>
              <span className={`st-src ${c}`}><a href={STATUS} target="_blank" rel="noopener noreferrer">RELEASE_LEVELS.md</a></span>
            </div>
          </div>
          <div className="st-actions">
            <ButtonLink locale={locale} href={localeHref(locale, "/contact")} primary>{t.contact}</ButtonLink>
            <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")}>{isTh ? "อะไรวัดแล้ว อะไรยังไม่ได้วัด" : "What is measured, and what is not"}</ButtonLink>
          </div>
        </Section>
      </PageShell>
    </>
  )
}
