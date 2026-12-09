import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120M (item 8, W5). A comparison with the project Delentia takes as its reference for the agent
// "body". Rules for this page: every row has a source for both sides; a side we could not confirm says
// "not stated in the pages we read"; no row says "better". Hermes facts were read from its README and its
// documentation (hermesagent.com, the site its GitHub page links to) on 2026-12-09. Re-read them before
// changing a row: Hermes changes quickly.

export const dynamic = "force-dynamic"
const READ_ON = "2026-12-09"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Delentia OS and Hermes Agent",
    "Delentia OS กับ Hermes Agent",
    "What Delentia OS and Hermes Agent each have and do not have, row by row, with a source for both sides. Not a benchmark: neither has been measured against the other on the same tasks.",
    "Delentia OS กับ Hermes Agent แต่ละตัวมีอะไรและไม่มีอะไร ทีละแถว พร้อมแหล่งอ้างทั้งสองฝั่ง ไม่ใช่การวัดผล ยังไม่เคยวัดทั้งสองบนงานเดียวกัน",
    "/compare/delentia-vs-hermes-agent",
    ["Hermes Agent", "Delentia OS", "AI agent runtime", "agent approval", "audit log"]
  )
}

const HERMES = "https://github.com/NousResearch/hermes-agent"
const H_DOCS = "https://hermesagent.com/docs/user-guide"
const D_REPO = "https://github.com/delentia-labs/Delentia-OS"

type Row = { k: string; d: string; h: string; ds: string; hs: string }

const ROWS: Record<Locale, Row[]> = {
  en: [
    { k: "License", d: "Apache-2.0", h: "MIT", ds: D_REPO, hs: HERMES },
    { k: "Asking a person before a risky action", d: "The action waits for a signature from a key or a device (Windows Hello) that you registered. The signature covers that exact action and is checked again before it runs.", h: "A prompt with once, session, always or deny. No answer within 300 seconds counts as deny.", ds: `${D_REPO}/blob/main/rct_control_plane/approvals.py`, hs: `${H_DOCS}/security` },
    { k: "A switch that skips asking", d: "None. Your policy decides which actions ask; making it looser is recorded as a loosening.", h: "Yes: --yolo, /yolo or approvals.mode off. A short list of destructive commands is refused even then.", ds: `${D_REPO}/blob/main/rct_control_plane/fdia_policy.py`, hs: `${H_DOCS}/security` },
    { k: "Record of what the agent did", d: "Every step goes to an audit log whose rows are hash-chained and signed; it can be checked offline, and its head can be anchored with an outside witness.", h: "A rotating tool-call log file and a session database. Chaining or signing is not stated in the pages we read.", ds: `${D_REPO}/blob/main/rct_control_plane/audit_chain.py`, hs: `${H_DOCS}/security` },
    { k: "After the agent reads outside text", d: "Once a web page, a file from outside or an external tool's output has been read, every action with a side effect waits for a signature.", h: "Not stated in the pages we read.", ds: `${D_REPO}/blob/main/rct_control_plane/governed_autonomous_loop.py`, hs: `${H_DOCS}/security` },
    { k: "Where commands run", d: "Local, Docker or SSH. The local shell is not a sandbox: it runs as your user, with resource limits.", h: "Local, Docker, SSH, Modal, Daytona and Vercel Sandbox, plus plugins. Docker runs with a read-only root and no capabilities; local is not sandboxed.", ds: `${D_REPO}/blob/main/rct_control_plane/sandbox.py`, hs: `${H_DOCS}/features/tools` },
    { k: "Chat apps", d: "7: Telegram, Discord, Slack, LINE, WhatsApp, Signal, email.", h: "28 listed, including Telegram, Discord, Slack, WhatsApp, Signal, email, Matrix, Microsoft Teams and LINE.", ds: `${D_REPO}/tree/main/rct_control_plane/gateways`, hs: `${H_DOCS}/messaging` },
    { k: "Models", d: "Ollama, OpenRouter, or any OpenAI-compatible endpoint.", h: "Ollama (needs a 64K context), LM Studio, vLLM, llama.cpp, any OpenAI-compatible endpoint, and many hosted providers.", ds: `${D_REPO}/blob/main/rct_control_plane/llm_provider.py`, hs: "https://hermesagent.com/docs/integrations/providers" },
    { k: "Schedules, subagents, skills, memory", d: "All four. Subagents cannot write files yet; a skill is kept only from an episode that passed its check and read nothing from outside.", h: "All four. Skills are created and improved by the agent; memory is two files loaded at the start of a session.", ds: D_REPO, hs: `${H_DOCS}/features/skills` },
    { k: "People using it", d: "Its author. 1 star on GitHub.", h: "About 269,000 stars on GitHub.", ds: D_REPO, hs: HERMES },
  ],
  th: [
    { k: "สัญญาอนุญาต", d: "Apache-2.0", h: "MIT", ds: D_REPO, hs: HERMES },
    { k: "ถามคนก่อนทำสิ่งที่เสี่ยง", d: "การกระทำรอลายเซ็นจากกุญแจหรืออุปกรณ์ (Windows Hello) ที่คุณลงทะเบียนไว้ ลายเซ็นผูกกับการกระทำนั้นเท่านั้น และถูกตรวจอีกครั้งก่อนรัน", h: "หน้าถามให้เลือก ครั้งเดียว ทั้งเซสชัน เสมอ หรือปฏิเสธ ถ้าไม่ตอบใน 300 วินาทีถือว่าปฏิเสธ", ds: `${D_REPO}/blob/main/rct_control_plane/approvals.py`, hs: `${H_DOCS}/security` },
    { k: "สวิตช์ที่ข้ามการถาม", d: "ไม่มี นโยบายของคุณเป็นตัวกำหนดว่าการกระทำไหนต้องถาม และการผ่อนกฎถูกบันทึกว่าเป็นการผ่อน", h: "มี: --yolo, /yolo หรือ approvals.mode off รายการคำสั่งทำลายล้างสั้น ๆ ยังถูกปฏิเสธแม้เปิดสวิตช์นี้", ds: `${D_REPO}/blob/main/rct_control_plane/fdia_policy.py`, hs: `${H_DOCS}/security` },
    { k: "บันทึกสิ่งที่ agent ทำ", d: "ทุกขั้นลงบันทึกตรวจสอบที่แต่ละแถวเชื่อม hash และลงนาม ตรวจแบบออฟไลน์ได้ และยึดหัวบันทึกกับพยานภายนอกได้", h: "ไฟล์บันทึกการเรียกเครื่องมือแบบหมุนเวียน และฐานข้อมูลเซสชัน หน้าที่เราอ่านไม่ได้ระบุว่าเชื่อม hash หรือลงนาม", ds: `${D_REPO}/blob/main/rct_control_plane/audit_chain.py`, hs: `${H_DOCS}/security` },
    { k: "หลัง agent อ่านข้อความจากภายนอก", d: "เมื่ออ่านหน้าเว็บ ไฟล์จากภายนอก หรือผลจากเครื่องมือภายนอกแล้ว ทุกการกระทำที่มีผลข้างเคียงต้องรอลายเซ็น", h: "หน้าที่เราอ่านไม่ได้ระบุ", ds: `${D_REPO}/blob/main/rct_control_plane/governed_autonomous_loop.py`, hs: `${H_DOCS}/security` },
    { k: "คำสั่งรันที่ไหน", d: "ในเครื่อง, Docker หรือ SSH shell ในเครื่องไม่ใช่ sandbox รันด้วยสิทธิ์ผู้ใช้ของคุณ มีการจำกัดทรัพยากร", h: "ในเครื่อง, Docker, SSH, Modal, Daytona และ Vercel Sandbox รวมถึงปลั๊กอิน Docker รันแบบ root อ่านอย่างเดียวและไม่มี capability ส่วนในเครื่องไม่มี sandbox", ds: `${D_REPO}/blob/main/rct_control_plane/sandbox.py`, hs: `${H_DOCS}/features/tools` },
    { k: "แอปแชต", d: "7 แอป: Telegram, Discord, Slack, LINE, WhatsApp, Signal และอีเมล", h: "ระบุไว้ 28 แอป รวม Telegram, Discord, Slack, WhatsApp, Signal, อีเมล, Matrix, Microsoft Teams และ LINE", ds: `${D_REPO}/tree/main/rct_control_plane/gateways`, hs: `${H_DOCS}/messaging` },
    { k: "โมเดล", d: "Ollama, OpenRouter หรือ endpoint ใดก็ได้ที่เข้ากันได้กับ OpenAI", h: "Ollama (ต้องมี context 64K), LM Studio, vLLM, llama.cpp, endpoint ที่เข้ากันได้กับ OpenAI และผู้ให้บริการบนคลาวด์อีกหลายราย", ds: `${D_REPO}/blob/main/rct_control_plane/llm_provider.py`, hs: "https://hermesagent.com/docs/integrations/providers" },
    { k: "ตารางเวลา subagent ทักษะ ความจำ", d: "มีครบทั้งสี่ subagent ยังเขียนไฟล์ไม่ได้ ทักษะถูกเก็บเฉพาะจากรอบที่ผ่านการตรวจและไม่ได้อ่านข้อมูลภายนอก", h: "มีครบทั้งสี่ agent สร้างและปรับทักษะเอง ความจำเป็นไฟล์สองไฟล์ที่โหลดตอนเริ่มเซสชัน", ds: D_REPO, hs: `${H_DOCS}/features/skills` },
    { k: "คนที่ใช้อยู่", d: "ผู้สร้างเอง มี 1 ดาวบน GitHub", h: "ประมาณ 269,000 ดาวบน GitHub", ds: D_REPO, hs: HERMES },
  ],
}

const COPY = {
  en: {
    title: "Delentia OS and Hermes Agent",
    lead: "Hermes Agent is the open-source agent Delentia takes as its reference for what an always-on agent should be able to do. This page says, row by row, what each has. It is not a benchmark: the two have never been measured on the same tasks.",
    read: `Hermes rows were read from its README and documentation on ${READ_ON}.`,
    tableT: "Row by row",
    col: ["What is compared", "Delentia OS", "Hermes Agent"],
    src: "source",
    whenT: "Which to choose",
    when: [
      { t: "Choose Hermes Agent", p: "When you want many chat apps and cloud sandboxes, a large community, and you are comfortable with yes/no approvals or none." },
      { t: "Choose Delentia OS", p: "When every risky action must wait for your own signature, and you want a record of what the agent did that someone else can check afterwards." },
    ],
    try: "Try Delentia OS",
    hermes: "Hermes Agent on GitHub",
  },
  th: {
    title: "Delentia OS กับ Hermes Agent",
    lead: "Hermes Agent เป็น agent โอเพนซอร์สที่ Delentia ใช้เป็นต้นแบบว่า agent ที่ทำงานตลอดเวลาควรทำอะไรได้บ้าง หน้านี้บอกทีละแถวว่าแต่ละตัวมีอะไร ไม่ใช่การวัดผล ทั้งสองยังไม่เคยถูกวัดบนงานเดียวกัน",
    read: `ข้อมูลฝั่ง Hermes อ่านจาก README และเอกสารของโปรเจกต์เมื่อวันที่ ${READ_ON}`,
    tableT: "เทียบทีละแถว",
    col: ["เรื่องที่เทียบ", "Delentia OS", "Hermes Agent"],
    src: "แหล่งอ้าง",
    whenT: "เลือกตัวไหน",
    when: [
      { t: "เลือก Hermes Agent", p: "เมื่อต้องการแอปแชตจำนวนมากและ sandbox บนคลาวด์ ชุมชนขนาดใหญ่ และยอมรับการอนุมัติแบบตอบใช่หรือไม่ หรือไม่ต้องอนุมัติเลย" },
      { t: "เลือก Delentia OS", p: "เมื่อทุกการกระทำที่เสี่ยงต้องรอลายเซ็นของคุณเอง และต้องการบันทึกสิ่งที่ agent ทำที่คนอื่นตรวจย้อนหลังได้" },
    ],
    try: "ลอง Delentia OS",
    hermes: "Hermes Agent บน GitHub",
  },
}

export default async function CompareHermesPage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const t = COPY[locale]
  const c = thc(locale)
  return (
    <PageShell locale={locale}>
      <PageHero locale={locale} title={t.title} lead={t.lead}>
        <p className={`sg-note ${c}`}>{t.read}</p>
      </PageHero>
      <Section locale={locale} id="rows" title={t.tableT}>
        <div className="st-table-wrap" tabIndex={0} role="group" aria-labelledby="rows-title">
          <table className="st-table">
            <thead>
              <tr>{t.col.map((h, i) => <th key={i} scope="col" className={c}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {ROWS[locale].map((r) => (
                <tr key={r.k}>
                  <th scope="row" className={c}>{r.k}</th>
                  <td className={c}>{r.d} <a className="st-cite" href={r.ds} target="_blank" rel="noopener noreferrer">{t.src}</a></td>
                  <td className={c}>{r.h} <a className="st-cite" href={r.hs} target="_blank" rel="noopener noreferrer">{t.src}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section locale={locale} id="when" title={t.whenT}>
        <div className="sg-grid2">
          {t.when.map((w) => (
            <div key={w.t}><h3 className={c}>{w.t}</h3><p className={c}>{w.p}</p></div>
          ))}
        </div>
        <div className="st-actions">
          <ButtonLink locale={locale} href={localeHref(locale, "/products")} primary>{t.try}</ButtonLink>
          <ButtonLink locale={locale} href={HERMES}>{t.hermes}</ButtonLink>
        </div>
      </Section>
    </PageShell>
  )
}
