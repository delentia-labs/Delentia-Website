import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120P (website item 8; the owner chose OpenClaw on 2026-12-11). Same rules as the Hermes page: every row
// has a source for both sides; a side we could not confirm says "not stated in the pages we read"; no row says
// "better". OpenClaw facts were read from its GitHub page and its documentation (docs.openclaw.ai) on
// 2026-12-11, with the key rows checked against the docs' own wording. Re-read before changing a row.
// Every row is shown to the owner before this page is published.

export const dynamic = "force-dynamic"
const READ_ON = "2026-12-11"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Delentia OS and OpenClaw",
    "Delentia OS กับ OpenClaw",
    "What Delentia OS and OpenClaw each have and do not have, row by row, with a source for both sides. Not a benchmark: neither has been measured against the other on the same tasks.",
    "Delentia OS กับ OpenClaw แต่ละตัวมีอะไรและไม่มีอะไร ทีละแถว พร้อมแหล่งอ้างทั้งสองฝั่ง ไม่ใช่การวัดผล ยังไม่เคยวัดทั้งสองบนงานเดียวกัน",
    "/compare/delentia-vs-openclaw",
    ["OpenClaw", "Delentia OS", "AI agent runtime", "exec approvals", "audit log"]
  )
}

const OC = "https://github.com/openclaw/openclaw"
const OC_DOCS = "https://docs.openclaw.ai"
const D_REPO = "https://github.com/delentia-labs/Delentia-OS"

type Row = { k: string; d: string; o: string; ds: string; os: string }

const ROWS: Record<Locale, Row[]> = {
  en: [
    { k: "License", d: "Apache-2.0", o: "MIT (OpenClaw Foundation)", ds: D_REPO, os: `${OC}/blob/main/LICENSE` },
    { k: "Asking a person before a risky action", d: "The action waits for a signature from a key or a device (Windows Hello) that you registered. The signature covers that exact action and is checked again before it runs.", o: "Shell commands can ask first: allow once, allow always (tied to the exact command and folder) or deny. When nobody answers, the fallback is deny by default. Signing of approvals is not stated in the pages we read.", ds: `${D_REPO}/blob/main/rct_control_plane/approvals.py`, os: `${OC_DOCS}/tools/exec-approvals` },
    { k: "A switch that skips asking", d: "None. Your policy decides which actions ask; making it looser is recorded as a loosening.", o: "Yes: security \"full\" with ask \"off\" (the \"yolo\" preset), or the \"Full access\" permission mode.", ds: `${D_REPO}/blob/main/rct_control_plane/fdia_policy.py`, os: `${OC_DOCS}/tools/exec-approvals` },
    { k: "Record of what the agent did", d: "Every step goes to an audit log whose rows are hash-chained and signed; it can be checked offline, and its head can be anchored with an outside witness.", o: "Session transcripts in a database, and an activity ledger that keeps metadata only (no prompts, tool arguments or results) for 30 days, up to 100,000 rows. Chaining or signing is not stated in the pages we read.", ds: `${D_REPO}/blob/main/rct_control_plane/audit_chain.py`, os: `${OC_DOCS}/gateway/audit` },
    { k: "After the agent reads outside text", d: "Once a web page, a file from outside or an external tool's output has been read, every action with a side effect waits for a signature.", o: "Outside content is wrapped in a marked untrusted boundary, and the docs advise a read-only reader agent and limiting tools. An automatic limit on actions after reading it is not stated in the pages we read.", ds: `${D_REPO}/blob/main/rct_control_plane/governed_autonomous_loop.py`, os: `${OC_DOCS}/gateway/security/prompt-injection` },
    { k: "Where commands run", d: "Local, Docker or SSH. The local shell is not a sandbox: it runs as your user, with resource limits.", o: "On the host by default (sandboxing is off by default). Sandboxes: Docker, Podman, SSH, OpenShell and Crabbox.", ds: `${D_REPO}/blob/main/rct_control_plane/sandbox.py`, os: `${OC_DOCS}/gateway/sandboxing` },
    { k: "Chat apps", d: "7: Telegram, Discord, Slack, LINE, WhatsApp, Signal, email.", o: "33 listed, including Telegram, WhatsApp, Discord, Slack, Signal, iMessage, Matrix, Microsoft Teams and LINE; some are plugins.", ds: `${D_REPO}/tree/main/rct_control_plane/gateways`, os: `${OC_DOCS}/channels` },
    { k: "Models", d: "Ollama, OpenRouter, or any OpenAI-compatible endpoint.", o: "Many hosted providers (OpenAI, Anthropic, Google, OpenRouter and others), plus Ollama, LM Studio, vLLM, llama.cpp and any custom base URL.", ds: `${D_REPO}/blob/main/rct_control_plane/llm_provider.py`, os: `${OC_DOCS}/concepts/model-providers` },
    { k: "Schedules, subagents, skills, memory", d: "All four. Subagents cannot write files yet; a skill is kept only from an episode that passed its check and read nothing from outside.", o: "All four. Skills are folders with a SKILL.md file; memory is Markdown files searched by the agent.", ds: D_REPO, os: `${OC_DOCS}/tools/skills` },
    { k: "People using it", d: "Its author. 1 star on GitHub.", o: "About 396,000 stars on GitHub.", ds: D_REPO, os: OC },
  ],
  th: [
    { k: "สัญญาอนุญาต", d: "Apache-2.0", o: "MIT (OpenClaw Foundation)", ds: D_REPO, os: `${OC}/blob/main/LICENSE` },
    { k: "ถามคนก่อนทำสิ่งที่เสี่ยง", d: "การกระทำรอลายเซ็นจากกุญแจหรืออุปกรณ์ (Windows Hello) ที่คุณลงทะเบียนไว้ ลายเซ็นผูกกับการกระทำนั้นเท่านั้น และถูกตรวจอีกครั้งก่อนรัน", o: "คำสั่ง shell ถามก่อนได้ ให้เลือก ครั้งเดียว อนุญาตเสมอ (ผูกกับคำสั่งและโฟลเดอร์นั้น) หรือปฏิเสธ ถ้าไม่มีใครตอบ ค่าเริ่มต้นคือปฏิเสธ หน้าที่เราอ่านไม่ได้ระบุว่าการอนุมัติมีการลงนาม", ds: `${D_REPO}/blob/main/rct_control_plane/approvals.py`, os: `${OC_DOCS}/tools/exec-approvals` },
    { k: "สวิตช์ที่ข้ามการถาม", d: "ไม่มี นโยบายของคุณเป็นตัวกำหนดว่าการกระทำไหนต้องถาม และการผ่อนกฎถูกบันทึกว่าเป็นการผ่อน", o: "มี: security \"full\" คู่กับ ask \"off\" (preset ชื่อ \"yolo\") หรือโหมดสิทธิ์ \"Full access\"", ds: `${D_REPO}/blob/main/rct_control_plane/fdia_policy.py`, os: `${OC_DOCS}/tools/exec-approvals` },
    { k: "บันทึกสิ่งที่ agent ทำ", d: "ทุกขั้นลงบันทึกตรวจสอบที่แต่ละแถวเชื่อม hash และลงนาม ตรวจแบบออฟไลน์ได้ และยึดหัวบันทึกกับพยานภายนอกได้", o: "บทสนทนาเก็บในฐานข้อมูล และบันทึกกิจกรรมที่เก็บเฉพาะข้อมูลประกอบ (ไม่เก็บ prompt อาร์กิวเมนต์ หรือผลของเครื่องมือ) นาน 30 วัน ไม่เกิน 100,000 แถว หน้าที่เราอ่านไม่ได้ระบุว่าเชื่อม hash หรือลงนาม", ds: `${D_REPO}/blob/main/rct_control_plane/audit_chain.py`, os: `${OC_DOCS}/gateway/audit` },
    { k: "หลัง agent อ่านข้อความจากภายนอก", d: "เมื่ออ่านหน้าเว็บ ไฟล์จากภายนอก หรือผลจากเครื่องมือภายนอกแล้ว ทุกการกระทำที่มีผลข้างเคียงต้องรอลายเซ็น", o: "ข้อความจากภายนอกถูกครอบด้วยเครื่องหมายว่าไม่น่าเชื่อถือ และเอกสารแนะนำให้ใช้ agent อ่านอย่างเดียวและจำกัดเครื่องมือ หน้าที่เราอ่านไม่ได้ระบุว่ามีการจำกัดการกระทำโดยอัตโนมัติหลังอ่าน", ds: `${D_REPO}/blob/main/rct_control_plane/governed_autonomous_loop.py`, os: `${OC_DOCS}/gateway/security/prompt-injection` },
    { k: "คำสั่งรันที่ไหน", d: "ในเครื่อง, Docker หรือ SSH shell ในเครื่องไม่ใช่ sandbox รันด้วยสิทธิ์ผู้ใช้ของคุณ มีการจำกัดทรัพยากร", o: "ค่าเริ่มต้นรันบนเครื่อง (sandbox ปิดอยู่เป็นค่าเริ่มต้น) มี sandbox ให้เลือก: Docker, Podman, SSH, OpenShell และ Crabbox", ds: `${D_REPO}/blob/main/rct_control_plane/sandbox.py`, os: `${OC_DOCS}/gateway/sandboxing` },
    { k: "แอปแชต", d: "7 แอป: Telegram, Discord, Slack, LINE, WhatsApp, Signal และอีเมล", o: "ระบุไว้ 33 รายการ รวม Telegram, WhatsApp, Discord, Slack, Signal, iMessage, Matrix, Microsoft Teams และ LINE บางตัวเป็นปลั๊กอิน", ds: `${D_REPO}/tree/main/rct_control_plane/gateways`, os: `${OC_DOCS}/channels` },
    { k: "โมเดล", d: "Ollama, OpenRouter หรือ endpoint ใดก็ได้ที่เข้ากันได้กับ OpenAI", o: "ผู้ให้บริการบนคลาวด์หลายราย (OpenAI, Anthropic, Google, OpenRouter และอื่น ๆ) รวมถึง Ollama, LM Studio, vLLM, llama.cpp และ base URL ที่กำหนดเอง", ds: `${D_REPO}/blob/main/rct_control_plane/llm_provider.py`, os: `${OC_DOCS}/concepts/model-providers` },
    { k: "ตารางเวลา subagent ทักษะ ความจำ", d: "มีครบทั้งสี่ subagent ยังเขียนไฟล์ไม่ได้ ทักษะถูกเก็บเฉพาะจากรอบที่ผ่านการตรวจและไม่ได้อ่านข้อมูลภายนอก", o: "มีครบทั้งสี่ ทักษะเป็นโฟลเดอร์ที่มีไฟล์ SKILL.md ความจำเป็นไฟล์ Markdown ที่ agent ค้นได้", ds: D_REPO, os: `${OC_DOCS}/tools/skills` },
    { k: "คนที่ใช้อยู่", d: "ผู้สร้างเอง มี 1 ดาวบน GitHub", o: "ประมาณ 396,000 ดาวบน GitHub", ds: D_REPO, os: OC },
  ],
}

const COPY = {
  en: {
    title: "Delentia OS and OpenClaw",
    lead: "OpenClaw is a widely used open-source personal agent that runs on your own machine. This page says, row by row, what each has. It is not a benchmark: the two have never been measured on the same tasks.",
    read: `OpenClaw rows were read from its GitHub page and documentation on ${READ_ON}.`,
    tableT: "Row by row",
    col: ["What is compared", "Delentia OS", "OpenClaw"],
    src: "source",
    whenT: "Which to choose",
    when: [
      { t: "Choose OpenClaw", p: "When you want many chat apps, many model providers, sandboxes on other machines, and a very large community, and approvals per command are enough for you." },
      { t: "Choose Delentia OS", p: "When every risky action must wait for your own signature, actions after reading outside text must wait too, and you want a record of what the agent did that someone else can check afterwards." },
    ],
    try: "Try Delentia OS",
    other: "OpenClaw on GitHub",
  },
  th: {
    title: "Delentia OS กับ OpenClaw",
    lead: "OpenClaw เป็น agent ส่วนตัวแบบโอเพนซอร์สที่มีคนใช้มาก รันบนเครื่องของคุณเอง หน้านี้บอกทีละแถวว่าแต่ละตัวมีอะไร ไม่ใช่การวัดผล ทั้งสองยังไม่เคยถูกวัดบนงานเดียวกัน",
    read: `ข้อมูลฝั่ง OpenClaw อ่านจากหน้า GitHub และเอกสารของโปรเจกต์เมื่อวันที่ ${READ_ON}`,
    tableT: "เทียบทีละแถว",
    col: ["เรื่องที่เทียบ", "Delentia OS", "OpenClaw"],
    src: "แหล่งอ้าง",
    whenT: "เลือกตัวไหน",
    when: [
      { t: "เลือก OpenClaw", p: "เมื่อต้องการแอปแชตและผู้ให้บริการโมเดลจำนวนมาก sandbox บนเครื่องอื่น และชุมชนขนาดใหญ่มาก และการอนุมัติทีละคำสั่งก็เพียงพอสำหรับคุณ" },
      { t: "เลือก Delentia OS", p: "เมื่อทุกการกระทำที่เสี่ยงต้องรอลายเซ็นของคุณเอง การกระทำหลังอ่านข้อความจากภายนอกต้องรอด้วย และต้องการบันทึกสิ่งที่ agent ทำที่คนอื่นตรวจย้อนหลังได้" },
    ],
    try: "ลอง Delentia OS",
    other: "OpenClaw บน GitHub",
  },
}

export default async function CompareOpenClawPage() {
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
                  <td className={c}>{r.o} <a className="st-cite" href={r.os} target="_blank" rel="noopener noreferrer">{t.src}</a></td>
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
          <ButtonLink locale={locale} href={OC}>{t.other}</ButtonLink>
        </div>
      </Section>
    </PageShell>
  )
}
