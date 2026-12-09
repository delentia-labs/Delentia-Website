import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { SITE_VERSION } from "@/lib/site-config"
import { DOWNLOAD_URL } from "@/lib/home-copy"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120N (P1): rebuilt on the shared parts, and corrected. The old page offered files of the archived
// delentia-gui repository (v1.0.1, macOS and Linux installers), two npm packages that do not exist
// (@delentia/delentia-os, fdia-wasm), a docs.delentia.com address, a `delentia-os[cli]` extra that does
// not exist, and "Python 3.11+" (the package needs 3.10 or newer). Everything below can be installed today;
// the Start-menu names come from Delentia-OS installer/windows/delentia.iss.

export const revalidate = 3600

const RELEASES = "https://github.com/delentia-labs/Delentia-OS/releases/latest"
const SUMS = "https://github.com/delentia-labs/Delentia-OS/releases/latest/download/SHA256SUMS.txt"
const QUICK_EN = "https://github.com/delentia-labs/Delentia-OS/blob/main/docs/demo/QUICKSTART_EN.md"
const QUICK_TH = "https://github.com/delentia-labs/Delentia-OS/blob/main/docs/demo/QUICKSTART_TH.md"
const REPORT = "https://github.com/delentia-labs/Delentia-OS/issues/new?template=install_report.yml"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Download Delentia OS",
    "ดาวน์โหลด Delentia OS",
    `Delentia OS ${SITE_VERSION}: a Windows installer, or pip on any system with Python 3.10 or newer. Free and open source (Apache-2.0).`,
    `Delentia OS ${SITE_VERSION}: ตัวติดตั้ง Windows หรือ pip บนระบบที่มี Python 3.10 ขึ้นไป ฟรีและโอเพนซอร์ส (Apache-2.0)`,
    "/downloads"
  )
}

const COPY = {
  en: {
    title: "Download Delentia OS",
    lead: `Version ${SITE_VERSION}. Free and open source. It runs on your own machine with a local model or your own provider key.`,
    win: "Download for Windows",
    notes: "Release notes",
    winT: "Windows installer",
    winP: "Installs for your user only and adds Delentia, Stop Delentia, Update Delentia and Check Delentia installation to the Start menu. It does not touch your data folder. The installer is not code-signed yet, so Windows SmartScreen warns before it runs.",
    sums: "SHA-256 checksums",
    pipT: "Any system with Python 3.10 or newer",
    pipP: "The same runtime from PyPI. The Desk opens in your browser.",
    tryT: "Try it without a model",
    tryP: "A fixed program stands in for the model; the tools, the safety gate, the signature wait and the signed audit log are real.",
    guide: "Step-by-step guide",
    otherT: "Other packages",
    other: [
      { name: "delentia-guard", cmd: "npm i -g delentia-guard", p: "An MCP proxy: every tool call is judged before it runs, and each decision goes to a signed audit log." },
      { name: "delentia-mcp", cmd: "npx delentia-mcp", p: "A connector to a small live MCP gateway on Cloudflare Workers. Six tools, no model of its own." },
    ],
    limitsT: "Before you install",
    limits: [
      "It is experimental software, not a finished product.",
      "The Windows installer is checked on clean GitHub runners for every release. macOS and Linux work through pip, but no outside user has reported an install on them yet.",
      "No result with a strong hosted model has been published yet.",
    ],
    report: "Report your install",
    measured: "What is measured",
  },
  th: {
    title: "ดาวน์โหลด Delentia OS",
    lead: `รุ่น ${SITE_VERSION} ฟรีและโอเพนซอร์ส รันบนเครื่องของคุณเองด้วยโมเดลในเครื่องหรือคีย์ผู้ให้บริการของคุณ`,
    win: "ดาวน์โหลดสำหรับ Windows",
    notes: "บันทึกรุ่น",
    winT: "ตัวติดตั้ง Windows",
    winP: "ติดตั้งเฉพาะผู้ใช้ของคุณ และเพิ่ม Delentia, Stop Delentia, Update Delentia และ Check Delentia installation ในเมนู Start ไม่แตะโฟลเดอร์ข้อมูลของคุณ ตัวติดตั้งยังไม่ได้ลงนามโค้ด Windows SmartScreen จึงเตือนก่อนรัน",
    sums: "ค่า SHA-256 สำหรับตรวจไฟล์",
    pipT: "ทุกระบบที่มี Python 3.10 ขึ้นไป",
    pipP: "รันไทม์ตัวเดียวกันจาก PyPI หน้า Desk เปิดในเบราว์เซอร์",
    tryT: "ลองโดยไม่ต้องมีโมเดล",
    tryP: "โปรแกรมที่กำหนดไว้ทำหน้าที่แทนโมเดล ส่วนเครื่องมือ ด่านความปลอดภัย การรอลายเซ็น และบันทึกตรวจสอบที่ลงนามเป็นของจริง",
    guide: "คู่มือทีละขั้น",
    otherT: "แพ็กเกจอื่น",
    other: [
      { name: "delentia-guard", cmd: "npm i -g delentia-guard", p: "MCP proxy: ทุกการเรียกเครื่องมือถูกตัดสินก่อนรัน และทุกการตัดสินถูกเขียนลงบันทึกตรวจสอบที่ลงนาม" },
      { name: "delentia-mcp", cmd: "npx delentia-mcp", p: "ตัวเชื่อมไปยัง MCP gateway ขนาดเล็กบน Cloudflare Workers เครื่องมือ 6 ตัว ไม่มีโมเดลของตัวเอง" },
    ],
    limitsT: "ก่อนติดตั้ง",
    limits: [
      "เป็นซอฟต์แวร์เชิงทดลอง ยังไม่ใช่ผลิตภัณฑ์ที่เสร็จ",
      "ตัวติดตั้ง Windows ถูกตรวจบนเครื่อง GitHub ที่สะอาดทุกครั้งที่ออกรุ่น macOS และ Linux ใช้ผ่าน pip ได้ แต่ยังไม่มีผู้ใช้ภายนอกรายงานการติดตั้งบนระบบเหล่านี้",
      "ยังไม่มีผลกับโมเดลที่เก่งซึ่งโฮสต์ภายนอกเผยแพร่",
    ],
    report: "รายงานผลการติดตั้ง",
    measured: "อะไรวัดแล้ว",
  },
}

export default async function DownloadsPage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const t = COPY[locale]
  const c = thc(locale)
  const isTh = locale === "th"
  return (
    <PageShell locale={locale}>
      <PageHero locale={locale} title={t.title} lead={t.lead}>
        <div className="st-actions">
          <ButtonLink locale={locale} href={DOWNLOAD_URL} primary>{t.win}</ButtonLink>
          <ButtonLink locale={locale} href={RELEASES}>{t.notes}</ButtonLink>
        </div>
      </PageHero>

      <Section locale={locale} id="windows" title={t.winT} lead={t.winP}>
        <p className={`sg-more ${c}`}><a href={SUMS} target="_blank" rel="noopener noreferrer">{t.sums}</a></p>
      </Section>

      <Section locale={locale} id="pip" title={t.pipT} lead={t.pipP}>
        <pre className="st-cmd st-cmd-block" tabIndex={0} aria-label={isTh ? "คำสั่ง" : "Commands"}><code>{"pip install delentia-os\ndelentia launch"}</code></pre>
        <h3 className={c}>{t.tryT}</h3>
        <p className={c}>{t.tryP}</p>
        <pre className="st-cmd st-cmd-block" tabIndex={0} aria-label={isTh ? "คำสั่ง" : "Commands"}><code>{isTh
          ? "delentia demo init\ndelentia demo run compare --scripted"
          : "delentia demo init --lang en\ndelentia demo run compare --scripted"}</code></pre>
        <p className={`sg-more ${c}`}><a href={isTh ? QUICK_TH : QUICK_EN} target="_blank" rel="noopener noreferrer">{t.guide}</a></p>
      </Section>

      <Section locale={locale} id="other" title={t.otherT}>
        <div className="sg-grid2">
          {t.other.map((o) => (
            <div key={o.name}>
              <h3 className={c}>{o.name}</h3>
              <p className={c}>{o.p}</p>
              <code className="st-cmd">{o.cmd}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section locale={locale} id="limits" title={t.limitsT}>
        <ul className="st-list">{t.limits.map((x) => <li key={x} className={c}>{x}</li>)}</ul>
        <div className="st-actions">
          <ButtonLink locale={locale} href={REPORT}>{t.report}</ButtonLink>
          <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")}>{t.measured}</ButtonLink>
        </div>
      </Section>
    </PageShell>
  )
}
