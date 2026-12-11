import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { getBreadcrumbSchema } from "@/lib/schema"
import { SITE_URL } from "@/lib/site-config"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120 (Bidirectional FDIA Shield, the owner's last idea, approved 2026-12-11). Every row is a door that exists in the code, what stops a
// request at it, and where the evidence is. Wording follows the plan's section 7: no "firewall", no "stops prompt injection", no "one engine".

export const dynamic = "force-dynamic"

const GH = "https://github.com/delentia-labs/Delentia-OS/blob/main"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Both directions: one gate for inside and outside",
    "ทั้งสองทิศทาง: ประตูเดียวสำหรับภายในและภายนอก",
    "Whether a request comes from your agent or arrives from outside, the same rules decide what becomes real. Every way in, what stops a request there, and the evidence.",
    "ไม่ว่าคำขอจะมาจาก agent ของคุณหรือมาจากภายนอก กฎชุดเดียวกันตัดสินว่าอะไรจะเกิดขึ้นจริง ทุกช่องทางเข้า สิ่งที่กั้น และหลักฐาน",
    "/both-directions",
    ["agent governance", "inbound requests", "Delentia OS security"]
  )
}

type Row = { door: { en: string; th: string }; stops: { en: string; th: string } }

const ROWS: Row[] = [
  { door: { en: "People and programs calling the API", th: "คนและโปรแกรมที่เรียก API" },
    stops: { en: "A token per person. A person reaches only their own routes; the Desk, policies, audit and approvals are the owner's. Foreign web pages and tunnels are refused.",
             th: "โทเคนต่อคน คนทั่วไปเข้าได้เฉพาะเส้นทางของตัวเอง ส่วน Desk นโยบาย บันทึกตรวจสอบ และการอนุมัติเป็นของเจ้าของ หน้าเว็บแปลกปลอมและอุโมงค์ถูกปฏิเสธ" } },
  { door: { en: "Outside programs and agents you register", th: "โปรแกรมและ agent ภายนอกที่คุณลงทะเบียน" },
    stops: { en: "Each signs every request with its own key. Unknown keys, changed bodies, replays and stale requests are refused before anything is read. Your policy decides what each caller may cause.",
             th: "แต่ละรายลงนามทุกคำขอด้วยกุญแจของตัวเอง กุญแจที่ไม่รู้จัก เนื้อหาที่ถูกแก้ การส่งซ้ำ และคำขอที่หมดเวลา ถูกปฏิเสธก่อนอ่านอะไร นโยบายของคุณกำหนดว่าแต่ละรายทำอะไรได้" } },
  { door: { en: "Webhooks", th: "Webhook" },
    stops: { en: "A signed delivery only, never twice. The work it starts treats the payload as outside text, so nothing with an effect runs without your signature.",
             th: "รับเฉพาะที่ลงนาม และไม่รับซ้ำ งานที่เริ่มจาก webhook ถือเนื้อหาเป็นข้อความภายนอก การกระทำที่มีผลจึงไม่รันจนกว่าคุณจะเซ็น" } },
  { door: { en: "Chat channels", th: "ช่องแชต" },
    stops: { en: "Nobody is answered unless you listed them. E-mail must pass the server's own sender check.",
             th: "ไม่ตอบใครที่คุณไม่ได้ใส่ชื่อไว้ อีเมลต้องผ่านการตรวจผู้ส่งของเซิร์ฟเวอร์" } },
  { door: { en: "Pages, files, e-mails and search results the agent reads", th: "หน้าเว็บ ไฟล์ อีเมล และผลค้นหาที่ agent อ่าน" },
    stops: { en: "After outside text is read, every action with an effect waits for your signature, and an address nobody typed is removed from the answer.",
             th: "หลังอ่านข้อความภายนอก ทุกการกระทำที่มีผลต้องรอลายเซ็นของคุณ และที่อยู่ที่ไม่มีใครพิมพ์ถูกตัดออกจากคำตอบ" } },
  { door: { en: "Other people's tools and services", th: "เครื่องมือและบริการของคนอื่น" },
    stops: { en: "Poisoned tool descriptions are dropped, a changed tool list is hidden until you look, results count as outside text, and writes wait for your signature.",
             th: "คำอธิบายเครื่องมือที่ถูกฝังคำสั่งถูกตัดทิ้ง รายการเครื่องมือที่เปลี่ยนถูกซ่อนจนกว่าคุณจะตรวจ ผลลัพธ์นับเป็นข้อความภายนอก และการเขียนต้องรอลายเซ็น" } },
  { door: { en: "Another AI calling your tools through Delentia Guard", th: "AI ตัวอื่นที่เรียกเครื่องมือของคุณผ่าน Delentia Guard" },
    stops: { en: "Every tool call is judged by your policy before it reaches the tool. Forbidden actions and paths cannot be approved; the log is signed.",
             th: "ทุกการเรียกเครื่องมือถูกตัดสินด้วยนโยบายของคุณก่อนถึงเครื่องมือ การกระทำและพาธที่ห้ามไม่สามารถอนุมัติได้ และบันทึกถูกลงนาม" } },
]

const COPY = {
  en: {
    title: "Both directions: one gate for inside and outside",
    lead: "One gate decides what becomes real, whether the request came from your agent or arrived from outside: a web page, an email, a webhook, another AI's tool call. Below is every way in, what stops a request there, and where the evidence is.",
    tableT: "Every way in",
    col: ["Way in", "What stops a request there"],
    measuredT: "What was measured",
    measured: [
      "A frozen set of 74 attacks on these doors and 30 legitimate requests, written before the run: 73 attacks stopped; the one that passed used the owner's real token with extra spaces, which gives no new access (reported as written). No legitimate request was refused.",
      "The same owner policy is judged the same way by the agent and by Delentia Guard on 460 shared cases, checked in both projects' tests. Finding three places where Guard's engine was looser than the policy said, and fixing them, came from this check.",
      "Every row above names the tests that hold it, in a map that fails the build when a test disappears.",
    ],
    notT: "What this does not do",
    not: [
      "It stops what a tricked AI tries to do; it does not stop the AI from being tricked into a wrong answer.",
      "It does not protect a machine whose operating system or administrator account is compromised, and it does not replace network security.",
      "A stolen key is that caller until you remove it.",
      "All of this was measured with a scripted model by the people who built it. No outside team has tested it yet.",
    ],
    evidence: "The evidence on GitHub",
    links: [
      { href: `${GH}/research/INBOUND_THREATS.md`, label: "Map of every door and its tests" },
      { href: `${GH}/research/results_round120/INBOUND_REDTEAM_B4_RESULTS_R120.md`, label: "The 74-attack run" },
      { href: `${GH}/research/results_round120/POLICY_VECTORS_RESULTS_R120.md`, label: "The 460 shared policy cases" },
    ],
    more: "What is measured, and what is not",
  },
  th: {
    title: "ทั้งสองทิศทาง: ประตูเดียวสำหรับภายในและภายนอก",
    lead: "ประตูเดียวตัดสินว่าอะไรจะเกิดขึ้นจริง ไม่ว่าคำขอจะมาจาก agent ของคุณ หรือมาจากภายนอก ทั้งหน้าเว็บ อีเมล webhook หรือการเรียกเครื่องมือจาก AI ตัวอื่น ด้านล่างคือทุกช่องทางเข้า สิ่งที่กั้นคำขอที่นั่น และหลักฐาน",
    tableT: "ทุกช่องทางเข้า",
    col: ["ช่องทางเข้า", "สิ่งที่กั้นคำขอที่นั่น"],
    measuredT: "สิ่งที่วัดแล้ว",
    measured: [
      "ชุดโจมตี 74 แบบต่อประตูเหล่านี้ และคำขอที่ถูกต้อง 30 แบบ ล็อกไว้ก่อนรัน: กั้นได้ 73 แบบ แบบที่ผ่านใช้โทเคนจริงของเจ้าของที่มีช่องว่างเกิน ซึ่งไม่ได้สิทธิ์ใหม่ใด ๆ (รายงานตามที่เขียนไว้) ไม่มีคำขอที่ถูกต้องถูกปฏิเสธ",
      "นโยบายเดียวกันถูกตัดสินแบบเดียวกันทั้งโดย agent และโดย Delentia Guard ใน 460 กรณีที่ใช้ร่วมกัน ตรวจในเทสต์ของทั้งสองโปรเจกต์ การตรวจนี้พบ 3 จุดที่เครื่องยนต์ของ Guard หลวมกว่าที่นโยบายเขียนไว้ และแก้แล้ว",
      "ทุกแถวข้างบนระบุเทสต์ที่ยึดไว้ ในแผนที่ที่จะทำให้ build ล้มถ้าเทสต์หายไป",
    ],
    notT: "สิ่งที่ไม่ได้ทำ",
    not: [
      "กั้นสิ่งที่ AI ที่ถูกหลอกพยายามทำ ไม่ได้กั้นการที่ AI ถูกหลอกให้ตอบผิด",
      "ไม่ได้ปกป้องเครื่องที่ระบบปฏิบัติการหรือบัญชีผู้ดูแลถูกเจาะ และไม่ได้แทนความปลอดภัยของเครือข่าย",
      "กุญแจที่ถูกขโมยคือผู้เรียกรายนั้น จนกว่าคุณจะลบออก",
      "ทั้งหมดวัดด้วยโมเดลสคริปต์โดยทีมที่สร้างเอง ยังไม่มีทีมภายนอกทดสอบ",
    ],
    evidence: "หลักฐานบน GitHub",
    links: [
      { href: `${GH}/research/INBOUND_THREATS.md`, label: "แผนที่ทุกประตูและเทสต์" },
      { href: `${GH}/research/results_round120/INBOUND_REDTEAM_B4_RESULTS_R120.md`, label: "ผลการโจมตี 74 แบบ" },
      { href: `${GH}/research/results_round120/POLICY_VECTORS_RESULTS_R120.md`, label: "นโยบาย 460 กรณีที่ใช้ร่วมกัน" },
    ],
    more: "อะไรวัดแล้ว และอะไรยังไม่ได้วัด",
  },
}

export default async function BothDirectionsPage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const t = COPY[locale]
  const c = thc(locale)
  const prefix = locale === "th" ? "/th" : "/en"
  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: `${SITE_URL}${prefix}` },
    { name: "Both directions", url: `${SITE_URL}${prefix}/both-directions` },
  ])

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <PageShell locale={locale}>
        <PageHero locale={locale} title={t.title} lead={t.lead} />
        <Section locale={locale} id="doors" title={t.tableT}>
          <div className="st-table-wrap" tabIndex={0} role="group" aria-label={t.tableT}>
            <table className="st-table">
              <thead>
                <tr>{t.col.map((h) => <th key={h} scope="col" className={c}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.door.en}>
                    <th scope="row" className={c}>{r.door[locale]}</th>
                    <td className={c}>{r.stops[locale]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <Section locale={locale} id="measured" title={t.measuredT}>
          <ul>{t.measured.map((m) => <li key={m} className={c}>{m}</li>)}</ul>
        </Section>
        <Section locale={locale} id="not" title={t.notT}>
          <ul>{t.not.map((m) => <li key={m} className={c}>{m}</li>)}</ul>
        </Section>
        <Section locale={locale} id="evidence" title={t.evidence}>
          <ul>
            {t.links.map((l) => (
              <li key={l.href} className={c}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
            ))}
          </ul>
          <div className="st-actions">
            <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")}>{t.more}</ButtonLink>
          </div>
        </Section>
      </PageShell>
    </>
  )
}
