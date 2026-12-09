import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getBreadcrumbSchema, getOrganizationSchema } from "@/lib/schema"
import { getRequestLocale } from "@/lib/request-locale"
import {
  SITE_ALGORITHM_COUNT, SITE_PUBLIC_SDK_COVERAGE, SITE_PUBLIC_SDK_RUN_DATE, SITE_PUBLIC_SDK_RUN_ID,
  SITE_PUBLIC_SDK_RUN_URL, SITE_PUBLIC_SDK_TESTS, SOCIAL_LINKS,
} from "@/lib/site-config"
import { PageShell, PageHero, Section, Stat, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120M (items 3 and 5). The founder's story (the five chapters, the two origins and the quote) is
// kept word for word. Removed, because they described things that do not exist or were not measured:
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
    "Delentia Labs is an independent research project by Ittirit Saengow, an architect from Khlong Toei, Bangkok, who builds Delentia OS by directing AI coding assistants. The story, the ideas behind it, and what is built.",
    "Delentia Labs เป็นโปรเจกต์วิจัยอิสระของอิทธิฤทธิ์ แซ่โง้ว ผู้ก่อตั้งจากคลองเตย กรุงเทพฯ ผู้สร้าง Delentia OS ด้วยการกำกับผู้ช่วยเขียนโค้ด AI เรื่องราว แนวคิดเบื้องหลัง และสิ่งที่สร้างแล้ว",
    "/about",
    ["Delentia Labs", "Ittirit Saengow", "FDIA", "AI agent runtime", "Thailand"]
  )
}

const COPY = {
  en: {
    title: "One founder, building in the open",
    lead: "Delentia Labs is an independent research project by Ittirit Saengow, an architect from Khlong Toei, Bangkok. He does not write code: he builds Delentia OS by directing AI coding assistants, and every claim on this site says how it was measured.",
    storyT: "Where it came from",
    originsT: "What the background brought",
    beliefT: "What we believe",
    numbersT: "The project today",
    algoT: "algorithms in the open-source runtime",
    algoP: "Each is a module with its own tests. Five act directly in the agent loop; the others advise or record.",
    algoSrc: "Delentia OS repository",
    testsT: "tests pass in the public CI",
    testsP: `Python 3.12, ${SITE_PUBLIC_SDK_COVERAGE} line coverage.`,
    testsSrc: `CI run ${SITE_PUBLIC_SDK_RUN_ID}, ${SITE_PUBLIC_SDK_RUN_DATE}`,
    quote: "AI is not the hero. The real hero is the Intent behind it, and the human who signs the final decision.",
    bio: "The biography here is not used to dramatize hardship. It explains why Delentia OS was designed around structure, traceability and accountability for outcomes from the beginning.",
    contact: "Contact",
    changelog: "Development changelog",
  },
  th: {
    title: "ผู้ก่อตั้งหนึ่งคน สร้างอย่างเปิดเผย",
    lead: "Delentia Labs เป็นโปรเจกต์วิจัยอิสระของอิทธิฤทธิ์ แซ่โง้ว ผู้ก่อตั้งจากคลองเตย กรุงเทพฯ เขาไม่ได้เขียนโค้ดเอง แต่สร้าง Delentia OS ด้วยการกำกับผู้ช่วยเขียนโค้ด AI และทุกข้อความที่อ้างบนเว็บนี้บอกว่าวัดมาอย่างไร",
    storyT: "จุดเริ่มต้น",
    originsT: "สิ่งที่พื้นฐานชีวิตให้มา",
    beliefT: "สิ่งที่เราเชื่อ",
    numbersT: "โปรเจกต์ในวันนี้",
    algoT: "อัลกอริทึมในรันไทม์โอเพนซอร์ส",
    algoP: "แต่ละตัวเป็นโมดูลที่มีชุดทดสอบของตัวเอง ห้าตัวทำงานโดยตรงในลูป agent ที่เหลือให้คำแนะนำหรือบันทึกผล",
    algoSrc: "repository ของ Delentia OS",
    testsT: "ชุดทดสอบที่ผ่านใน CI สาธารณะ",
    testsP: `Python 3.12 ครอบคลุมโค้ด ${SITE_PUBLIC_SDK_COVERAGE}`,
    testsSrc: `CI run ${SITE_PUBLIC_SDK_RUN_ID} วันที่ ${SITE_PUBLIC_SDK_RUN_DATE}`,
    quote: "AI ไม่ใช่พระเอก พระเอกตัวจริงคือ Intent ที่อยู่เบื้องหลัง และมนุษย์ผู้ลงนามการตัดสินใจสุดท้าย",
    bio: "ชีวประวัติในส่วนนี้ไม่ได้ถูกใช้เพื่อเล่าความลำบาก แต่เพื่ออธิบายว่าเหตุใด Delentia OS จึงถูกออกแบบให้ยึดกับโครงสร้าง การตรวจสอบย้อนกลับ และความรับผิดชอบต่อผลลัพธ์ตั้งแต่วันแรก",
    contact: "ติดต่อ",
    changelog: "บันทึกการพัฒนา",
  },
}

// The founder's own chapters, kept word for word from the previous page, now in date order.
const STORY = {
  en: [
    { period: "Foundation", title: "Khlong Toei: where it all began", desc: "Growing up in a Khlong Toei flat community in Bangkok, the fire escape stairwell became the first classroom: observing patterns in chaos, finding order where none seemed to exist. This is where the instinct to 'see through systems' was forged." },
    { period: "Education", title: "Architecture of thought", desc: "Studied Facility Management at the Faculty of Architecture, while independently continuing into computers, website design, and SEO. That cross-disciplinary self-education created systems thinking and a working instinct for managing complex structures." },
    { period: "2025-06-25", title: "Mobile phone + LLMs = a new system", desc: "The first meaningful interaction with AI systems. What others saw as a tool, the Architect saw as a canvas. Within hours, the seed of Reverse Component Thinking was planted: starting from the desired future and working backward." },
    { period: "About 30 days", title: "Documentation sprint", desc: "Armed with mobile devices and LLMs (GPT, Gemini, Perplexity), built the entire Delentia OS framework in an intensive documentation sprint. Further developed on ROG Ally X + WSL Ubuntu + IDE. No team. No external funding. Just intent, structure, and persistence." },
    { period: "August 2025", title: "Personal transformation and commitment", desc: "A period of deep reflection and personal transformation led to a profound commitment: building systems that could help me escape the cycles I was trapped in. This crystallized the FDIA equation from lived experience, not academic theory." },
  ],
  th: [
    { period: "รากฐาน", title: "คลองเตย จุดเริ่มต้นของทุกอย่าง", desc: "เติบโตในชุมชนแฟลตคลองเตย กรุงเทพฯ บันไดหนีไฟกลายเป็นห้องเรียนแรก สังเกตรูปแบบในความโกลาหล ค้นหาระเบียบในที่ที่ดูเหมือนไม่มี นี่คือจุดที่สัญชาตญาณ 'มองทะลุระบบ' ถูกหล่อหลอม" },
    { period: "การศึกษา", title: "สถาปัตยกรรมแห่งความคิด", desc: "เรียนสาขาการจัดการทรัพยากรอาคาร คณะสถาปัตยกรรมศาสตร์ แต่เลือกศึกษาและเรียนรู้ด้วยตนเองต่อด้าน computer - website design - SEO ทำให้เกิดการเรียนรู้และศึกษาข้ามสายความรู้ จนทำให้เกิด Systems Thinking และศิลปะของการจัดการโครงสร้างที่ซับซ้อน" },
    { period: "2025-06-25", title: "มือถือ + LLMs = ระบบใหม่", desc: "การปฏิสัมพันธ์ครั้งแรกที่มีความหมายกับระบบ AI สิ่งที่คนอื่นมองว่าเป็นเครื่องมือ The Architect มองว่าเป็นผืนผ้าใบ เมล็ดพันธุ์ของ Reverse Component Thinking ถูกปลูก" },
    { period: "ประมาณ 30 วัน", title: "30 วันสู่ The 9 Codex", desc: "ด้วยมือถือ Android และกลุ่มดาว LLMs (GPT, Gemini, Perplexity) สร้าง Delentia OS MVP ทั้งหมดในช่วงเวลา Documentation Sprint ต่อมาพัฒนาต่อบน ROG Ally X + WSL Ubuntu + IDE อย่างเป็นระบบ ไม่มีทีม ไม่มีทุน มีแค่ Intent, Structure และ Persistence" },
    { period: "สิงหาคม 2025", title: "การเปลี่ยนแปลงและคำปฏิญาณ", desc: "ช่วงเวลาแห่งการสะท้อนตัวเองและการเติบโตทางจิตใจ นำไปสู่คำมั่นสัญญาอันลึกซึ้ง: สร้างระบบที่ช่วยให้ตัวเองหลุดจากวงจรที่ติดค้างอยู่ การเปลี่ยนแปลงส่วนตัวนี้ทำให้สมการ FDIA ตกผลึกจากความจริงของชีวิต ไม่ใช่ทฤษฎีทางวิชาการ" },
  ],
}

const ORIGINS = {
  en: [
    { t: "Pressure turned into systems thinking", p: "Growing up in Khlong Toei did not just create a story. It trained pattern recognition under pressure and forced every decision to justify its cost. That discipline shows up directly in Delentia OS governance design." },
    { t: "Facility management became AI governance", p: "A Facility Management background shaped how lifecycle, dependency, stakeholder alignment, and operational control are handled. Those same instincts were later translated into AI runtime architecture." },
  ],
  th: [
    { t: "ความกดดันกลายเป็น Systems Thinking", p: "การเติบโตในคลองเตยไม่ได้ให้แค่เรื่องราว แต่มันฝึกการมอง pattern ในสภาพแวดล้อมที่ซับซ้อนและบังคับให้ทุกการตัดสินใจคุ้มค่า นี่คือฐานของ governance thinking ใน Delentia OS" },
    { t: "Facility Management กลายเป็น AI Governance", p: "พื้นฐานด้านการจัดการทรัพยากรอาคารหล่อหลอมวิธีคิดเรื่อง lifecycle, dependency, stakeholder และ operational control ซึ่งถูกแปลงต่อมาเป็น architecture ของ AI runtime" },
  ],
}

// "Radical honesty" used to promise a confidence score on every output, which the system does not give.
const BELIEFS = {
  en: [
    { t: "Radical honesty", p: "Every number on this site names how it was measured, and what has not been measured is listed as such." },
    { t: "Survivor's empathy", p: "Designed for those with limited resources. If it works on a single phone, it works everywhere." },
    { t: "Verifiable truth", p: "What the agent did must be checkable afterwards. We do not claim a hallucination rate: an earlier figure was withdrawn because it could not be reproduced." },
    { t: "Human-centric power", p: "AI is not the hero. The real hero is the Intent behind it, and the human who signs the final decision." },
    { t: "Long-term stewardship", p: "Every line of code is part of a living organism. We build for decades, not quarters." },
  ],
  th: [
    { t: "ซื่อตรงอย่างถึงที่สุด", p: "ตัวเลขทุกตัวบนเว็บนี้บอกว่าวัดมาอย่างไร และสิ่งที่ยังไม่ได้วัดก็บอกไว้ว่ายังไม่ได้วัด" },
    { t: "เข้าใจคนที่มีทรัพยากรจำกัด", p: "ออกแบบสำหรับผู้ที่มีทรัพยากรจำกัด ถ้ามันทำงานบนมือถือได้ มันทำงานได้ทุกที่" },
    { t: "ความจริงที่ตรวจสอบได้", p: "สิ่งที่ agent ทำต้องตรวจสอบย้อนหลังได้ เราไม่อ้างอัตรา hallucination ตัวเลขที่เคยใช้ถูกถอนเพราะทำซ้ำไม่ได้" },
    { t: "มนุษย์เป็นศูนย์กลาง", p: "AI ไม่ใช่พระเอก พระเอกตัวจริงคือ Intent และมนุษย์ผู้ลงนามการตัดสินใจสุดท้าย" },
    { t: "ดูแลระยะยาว", p: "ทุกบรรทัดโค้ดเป็นส่วนหนึ่งของสิ่งมีชีวิต เราสร้างเพื่อทศวรรษ ไม่ใช่ไตรมาส" },
  ],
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
            <blockquote className={c}>{t.quote}</blockquote>
            <figcaption>Ittirit Saengow · อิทธิฤทธิ์ แซ่โง้ว</figcaption>
          </figure>
        </PageHero>

        <Section locale={locale} id="story" title={t.storyT} lead={t.bio}>
          <ol className="st-steps st-story">
            {STORY[locale].map((s) => (
              <li key={s.title}>
                <span className={`st-step-name ${c}`}>{s.title}</span>
                <p className={c}>{s.desc}</p>
                <span className={`st-step-state ${c}`}>{s.period}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section locale={locale} id="origins" title={t.originsT}>
          <div className="sg-grid2">
            {ORIGINS[locale].map((o) => (
              <div key={o.t}>
                <h3 className={c}>{o.t}</h3>
                <p className={c}>{o.p}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section locale={locale} id="beliefs" title={t.beliefT}>
          <div className="sg-ways st-ways5">
            {BELIEFS[locale].map((b) => (
              <div key={b.t}>
                <h3 className={c}>{b.t}</h3>
                <p className={c}>{b.p}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section locale={locale} id="today" title={t.numbersT}>
          <div className="sg-grid2">
            <Stat locale={locale} value={String(SITE_ALGORITHM_COUNT)} title={t.algoT} source={t.algoSrc} href={SOCIAL_LINKS.platformGithub}>
              {t.algoP}
            </Stat>
            <Stat locale={locale} value={SITE_PUBLIC_SDK_TESTS.toLocaleString("en-US")} title={t.testsT} source={t.testsSrc} href={SITE_PUBLIC_SDK_RUN_URL}>
              {t.testsP}
            </Stat>
          </div>
          <div className="st-actions">
            <ButtonLink locale={locale} href={localeHref(locale, "/contact")} primary>{t.contact}</ButtonLink>
            <ButtonLink locale={locale} href={localeHref(locale, "/changelog")}>{t.changelog}</ButtonLink>
          </div>
        </Section>
      </PageShell>
    </>
  )
}
