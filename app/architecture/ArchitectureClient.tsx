"use client"

// Round 120M (items 3 and 5). This page used to describe a "10-layer cognitive architecture" (hardware
// abstraction, self-evolving orchestration, a production stack of "52+ runtime components") and showed
// "52+" and "Hallucination / SLA" as numbers. None of that describes what runs: 52 was how many private
// services started together in one test, not a production system, and nothing about hallucination or an
// SLA has been measured. The page now describes what is built: the eight-step cycle every agent episode
// passes, the three pieces you can install, and which parts are not built yet. The old text is in git
// history.
import { usePathname } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { getLocaleFromPathname } from "@/lib/i18n"
import {
  SITE_PUBLIC_SDK_COVERAGE, SITE_PUBLIC_SDK_RUN_DATE, SITE_PUBLIC_SDK_RUN_ID, SITE_PUBLIC_SDK_RUN_URL,
  SITE_PUBLIC_SDK_TESTS, SOCIAL_LINKS,
} from "@/lib/site-config"
import { PageShell, PageHero, Section, Stat, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

type Step = { name: string; does: string; state: string }

const COPY = {
  en: {
    title: "How Delentia OS is put together",
    lead: "One agent loop. Every episode passes the same eight steps, whatever started it: a chat, a schedule, a webhook or another agent. The language model proposes; the steps around it decide what is allowed to happen and keep a record.",
    cycleT: "The eight steps of every episode",
    cycleL: "Each step names what it does and how far it is built. \"Built\" means it runs in every episode and has tests; it does not mean it has been shown to make the model better.",
    steps: [
      { name: "Guard", does: "Screens the request for injected instructions and computes the FDIA gate before any risky tool runs.", state: "Built" },
      { name: "Think", does: "Writes an RCT-7 plan into the prompt and reads requirements it can check from your own words.", state: "Partly built: the model-assisted parts are opt-in" },
      { name: "Route", does: "Sends small, low-risk tasks down a short path and everything else down a step-by-step one.", state: "Built" },
      { name: "Act", does: "Judges every tool call against your rules. Risky ones wait for your signature, with a key or a device such as Windows Hello.", state: "Built" },
      { name: "Compress", does: "Shortens very large tool output for the model and keeps the original, which the agent can read back.", state: "Built; the saving depends on the task" },
      { name: "Verify", does: "Checks the answer against what the tools actually returned. It decides what may be learned, never what you are shown.", state: "Partly built: a rule-based check" },
      { name: "Record", does: "Writes every step to a hash-chained, signed audit log. A separate notary process and an outside witness can hold its head.", state: "Built: a changed row is detected" },
      { name: "Learn", does: "Keeps a skill only from an episode that passed Verify and read nothing from outside.", state: "Built; benefit not measured" },
    ] as Step[],
    piecesT: "What you can install",
    pieces: [
      { t: "Delentia OS", p: "The agent runtime above, with the Desk (its web page), a Windows installer and a command line. Runs on your computer with a local model or your own provider key." },
      { t: "Delentia Guard", p: "A separate process between an AI client and its MCP tools: it judges each tool call and signs an audit log. Useful when you keep your own agent." },
      { t: "Delentia MCP", p: "A connector to a small MCP gateway on Cloudflare Workers with six tools, including the FDIA gate. It has no model of its own." },
    ],
    install: "How to install each piece",
    numbersT: "What is measured about the code",
    testsT: "Tests pass in the public CI",
    testsP: `Python 3.12, ${SITE_PUBLIC_SDK_COVERAGE} line coverage. Tests show the code does what its authors meant; they do not show it helps a model do a task.`,
    testsSrc: `CI run ${SITE_PUBLIC_SDK_RUN_ID}, ${SITE_PUBLIC_SDK_RUN_DATE}`,
    notT: "Not built yet",
    not: [
      "A public host: today it runs on your own machine only.",
      "Subagents that write and have their work merged back.",
      "A sandbox for the shell tool: it runs as your own user.",
      "Any measurement showing the runtime makes a model succeed more often.",
    ],
    more: "Read the full status",
    evidence: "What is measured, and how",
    code: "Read the code",
  },
  th: {
    title: "Delentia OS ประกอบขึ้นอย่างไร",
    lead: "ลูป agent หนึ่งลูป ทุกรอบผ่านแปดขั้นเดียวกันไม่ว่าจะเริ่มจากแชต ตารางเวลา webhook หรือ agent ตัวอื่น โมเดลภาษาเป็นผู้เสนอ ส่วนขั้นตอนรอบ ๆ โมเดลเป็นผู้ตัดสินว่าอะไรเกิดขึ้นได้ และเก็บบันทึกไว้",
    cycleT: "แปดขั้นของทุกรอบการทำงาน",
    cycleL: "แต่ละขั้นบอกว่าทำอะไรและสร้างไปถึงไหนแล้ว \"สร้างแล้ว\" หมายถึงทำงานในทุกรอบและมีชุดทดสอบ ไม่ได้หมายความว่าพิสูจน์แล้วว่าช่วยให้โมเดลทำงานได้ดีขึ้น",
    steps: [
      { name: "Guard", does: "คัดกรองคำสั่งแฝงในคำขอ และคำนวณด่าน FDIA ก่อนเครื่องมือที่เสี่ยงจะทำงาน", state: "สร้างแล้ว" },
      { name: "Think", does: "เขียนแผน RCT-7 ลงในพรอมต์ และอ่านข้อกำหนดที่ตรวจได้จากถ้อยคำของคุณเอง", state: "สร้างบางส่วน ส่วนที่ใช้โมเดลช่วยต้องเปิดเอง" },
      { name: "Route", does: "ส่งงานเล็กที่เสี่ยงต่ำไปทางสั้น งานอื่นไปทางที่ทำทีละขั้น", state: "สร้างแล้ว" },
      { name: "Act", does: "ตัดสินทุกการเรียกเครื่องมือตามกฎของคุณ ตัวที่เสี่ยงต้องรอลายเซ็นของคุณ ด้วยกุญแจหรืออุปกรณ์อย่าง Windows Hello", state: "สร้างแล้ว" },
      { name: "Compress", does: "ย่อผลลัพธ์ของเครื่องมือที่ยาวมากก่อนส่งให้โมเดล และเก็บต้นฉบับไว้ให้ agent อ่านกลับได้", state: "สร้างแล้ว ประหยัดได้มากน้อยตามงาน" },
      { name: "Verify", does: "ตรวจคำตอบกับสิ่งที่เครื่องมือส่งกลับมาจริง ใช้ตัดสินว่าอะไรเรียนรู้ได้ ไม่ได้ใช้ตัดสินว่าคุณจะเห็นอะไร", state: "สร้างบางส่วน เป็นการตรวจด้วยกฎ" },
      { name: "Record", does: "เขียนทุกขั้นลงบันทึกตรวจสอบที่เชื่อม hash และลงนาม โพรเซส notary ที่แยกออกมาและพยานภายนอกถือหัวบันทึกได้", state: "สร้างแล้ว ตรวจพบการแก้ไขได้ แต่ไม่ได้ป้องกันการแก้ไข" },
      { name: "Learn", does: "เก็บทักษะเฉพาะจากรอบที่ผ่าน Verify และไม่ได้อ่านข้อมูลจากภายนอก", state: "สร้างแล้ว ยังไม่ได้วัดประโยชน์" },
    ] as Step[],
    piecesT: "สิ่งที่ติดตั้งได้",
    pieces: [
      { t: "Delentia OS", p: "รันไทม์ agent ข้างบน พร้อม Desk (หน้าเว็บของระบบ) ตัวติดตั้งสำหรับ Windows และ command line รันบนคอมพิวเตอร์ของคุณด้วยโมเดลในเครื่องหรือคีย์ของคุณเอง" },
      { t: "Delentia Guard", p: "โพรเซสแยกที่อยู่ระหว่างไคลเอนต์ AI กับเครื่องมือ MCP ตัดสินทุกการเรียกเครื่องมือและลงนามบันทึกตรวจสอบ เหมาะเมื่อคุณใช้ agent ของตัวเองอยู่แล้ว" },
      { t: "Delentia MCP", p: "ตัวเชื่อมไปยัง MCP gateway ขนาดเล็กบน Cloudflare Workers มีเครื่องมือ 6 ตัว รวมด่าน FDIA ไม่มีโมเดลของตัวเอง" },
    ],
    install: "วิธีติดตั้งแต่ละชิ้น",
    numbersT: "สิ่งที่วัดได้เกี่ยวกับโค้ด",
    testsT: "ชุดทดสอบที่ผ่านใน CI สาธารณะ",
    testsP: `Python 3.12 ครอบคลุมโค้ด ${SITE_PUBLIC_SDK_COVERAGE} ชุดทดสอบบอกว่าโค้ดทำตามที่ผู้เขียนตั้งใจ ไม่ได้บอกว่าช่วยให้โมเดลทำงานสำเร็จ`,
    testsSrc: `CI run ${SITE_PUBLIC_SDK_RUN_ID} วันที่ ${SITE_PUBLIC_SDK_RUN_DATE}`,
    notT: "ยังไม่ได้สร้าง",
    not: [
      "เครื่องให้บริการสาธารณะ ตอนนี้รันได้บนเครื่องของคุณเท่านั้น",
      "subagent ที่เขียนไฟล์ได้และรวมงานกลับเข้ามา",
      "sandbox สำหรับเครื่องมือ shell ตอนนี้รันด้วยสิทธิ์ผู้ใช้ของคุณเอง",
      "ผลการวัดที่แสดงว่ารันไทม์ทำให้โมเดลทำงานสำเร็จบ่อยขึ้น",
    ],
    more: "อ่านสถานะทั้งหมด",
    evidence: "อะไรวัดแล้ว และวัดอย่างไร",
    code: "อ่านโค้ด",
  },
}

export default function ArchitecturePage() {
  const { language } = useLanguage()
  const pathname = usePathname()
  const locale: Locale = (getLocaleFromPathname(pathname) || language) === "th" ? "th" : "en"
  const t = COPY[locale]
  const c = thc(locale)

  return (
    <PageShell locale={locale}>
      <PageHero locale={locale} title={t.title} lead={t.lead}>
        <div className="st-actions">
          <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")} primary>{t.evidence}</ButtonLink>
          <ButtonLink locale={locale} href={SOCIAL_LINKS.platformGithub}>{t.code}</ButtonLink>
        </div>
      </PageHero>

      <Section locale={locale} id="cycle" title={t.cycleT} lead={t.cycleL}>
        <ol className="st-steps">
          {t.steps.map((s) => (
            <li key={s.name}>
              <span className="st-step-name">{s.name}</span>
              <p className={c}>{s.does}</p>
              <span className={`st-step-state ${c}`}>{s.state}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section locale={locale} id="pieces" title={t.piecesT}>
        <div className="sg-ways">
          {t.pieces.map((p) => (
            <div key={p.t}>
              <h3>{p.t}</h3>
              <p className={c}>{p.p}</p>
            </div>
          ))}
        </div>
        <p className="sg-more"><a href={localeHref(locale, "/products")} className={c}>{t.install}</a></p>
      </Section>

      <Section locale={locale} id="numbers" title={t.numbersT}>
        <div className="sg-grid2">
          <Stat locale={locale} value={SITE_PUBLIC_SDK_TESTS.toLocaleString("en-US")} title={t.testsT} source={t.testsSrc} href={SITE_PUBLIC_SDK_RUN_URL}>
            {t.testsP}
          </Stat>
          <div>
            <h3 className={c}>{t.notT}</h3>
            <ul className="st-list">
              {t.not.map((n) => <li key={n} className={c}>{n}</li>)}
            </ul>
          </div>
        </div>
        <p className="sg-more"><a href={localeHref(locale, "/benchmark")} className={c}>{t.more}</a></p>
      </Section>
    </PageShell>
  )
}
