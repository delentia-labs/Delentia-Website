"use client"

import { useLanguage } from "@/components/language-provider"
import { usePathname } from "next/navigation"
import { getLocaleFromPathname } from "@/lib/i18n"
import { SOCIAL_LINKS } from "@/lib/site-config"
import { DOWNLOAD_URL } from "@/lib/home-copy"
import { PageShell, PageHero, Section, ButtonLink, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 87 (claims review). This page used to present three products: "Delentia Platform" (a testing and
// certification platform), "Delentia AI" (a Personal Agent OS / creative engine) and "SignedAI" (a hallucination
// reduction API). None of those is offered as described. What exists, and can be installed today:
//   1. delentia-os   the open-source agent runtime (pip install delentia-os)
//   2. delentia-mcp  a connector to a small live MCP gateway on Cloudflare Workers (npx delentia-mcp)
//   3. delentia-guard an MCP proxy that gates tool calls and signs an audit log (npm)
// plus the SignedAI jury, which is a component of the runtime. The two retired product pages redirect here.

type Row = { en: string; th: string }
type Product = {
  id: string
  title: string
  tag: Row
  desc: Row
  features: Row[]
  install: string
  href: string
  hrefLabel: Row
}

const products: Product[] = [
  {
    id: "delentia-os",
    title: "Delentia OS",
    tag: { en: "Open-source agent runtime", th: "รันไทม์ agent โอเพนซอร์ส" },
    desc: {
      en: "An agent loop in which every action passes a safety gate, risky actions wait for a human signature, and every episode leaves a signed, hash-chained audit log. Runs on your machine with a local model or your own provider key.",
      th: "ลูป agent ที่ทุกการกระทำผ่านด่านความปลอดภัย การกระทำที่เสี่ยงรอลายเซ็นของมนุษย์ และทุกรอบทิ้งบันทึกตรวจสอบที่ลงนามและเชื่อม hash รันบนเครื่องของคุณด้วยโมเดลในเครื่องหรือคีย์ของคุณเอง",
    },
    features: [
      { en: "Model-free demo: delentia demo run compare --scripted", th: "เดโมที่ไม่ต้องมีโมเดล: delentia demo run compare --scripted" },
      { en: "Policy written in plain sentences, shown back before saving", th: "นโยบายที่เขียนเป็นประโยคธรรมดา แสดงให้ดูก่อนบันทึก" },
      { en: "Memory you can replay, revoke and erase", th: "หน่วยความจำที่ย้อนดู เพิกถอน และลบได้" },
      { en: "Optional jury of independent models (SignedAI)", th: "คณะลูกขุนของโมเดลอิสระแบบเลือกใช้ (SignedAI)" },
    ],
    install: "pip install delentia-os",
    href: SOCIAL_LINKS.platformGithub,
    hrefLabel: { en: "GitHub", th: "GitHub" },
  },
  {
    id: "delentia-guard",
    title: "Delentia Guard",
    tag: { en: "MCP proxy", th: "MCP proxy" },
    desc: {
      en: "Sits between an AI client and its MCP tools: every tool call is judged before it runs, and each decision is written to an Ed25519-signed audit log. It runs as a separate process from the agent.",
      th: "อยู่ระหว่างไคลเอนต์ AI กับเครื่องมือ MCP: ทุกการเรียกเครื่องมือถูกตัดสินก่อนรัน และทุกการตัดสินถูกเขียนลงบันทึกตรวจสอบที่ลงนาม Ed25519 ทำงานเป็นโพรเซสแยกจาก agent",
    },
    features: [
      { en: "Signed audit log you can verify offline", th: "บันทึกตรวจสอบที่ลงนามและตรวจแบบออฟไลน์ได้" },
      { en: "Refuses calls that name its own key file or log", th: "ปฏิเสธการเรียกที่ระบุไฟล์กุญแจหรือบันทึกของตัวเอง" },
      { en: "Apache-2.0", th: "Apache-2.0" },
    ],
    install: "npm i -g delentia-guard",
    href: "https://www.npmjs.com/package/delentia-guard",
    hrefLabel: { en: "npm", th: "npm" },
  },
  {
    id: "delentia-mcp",
    title: "Delentia MCP",
    tag: { en: "Live MCP connector", th: "ตัวเชื่อม MCP ที่ใช้งานอยู่" },
    desc: {
      en: "A connector to a small live MCP gateway running on Cloudflare Workers: six tools including the FDIA gate evaluation, a seven-step reasoning prompt and context compression. It is a gateway for your own model; it has no model of its own.",
      th: "ตัวเชื่อมไปยัง MCP gateway ขนาดเล็กที่ทำงานอยู่บน Cloudflare Workers: เครื่องมือ 6 ตัว รวมการประเมินด่าน FDIA พรอมต์การให้เหตุผลเจ็ดขั้น และการบีบอัดบริบท เป็นช่องทางสำหรับโมเดลของคุณเอง ไม่มีโมเดลของตัวเอง",
    },
    features: [
      { en: "Six tools, 286 passing tests in the connector's CI", th: "เครื่องมือ 6 ตัว ชุดทดสอบผ่าน 286 รายการใน CI ของตัวเชื่อม" },
      { en: "No SLA and no uptime promise", th: "ไม่มี SLA และไม่สัญญา uptime" },
    ],
    install: "npx delentia-mcp",
    href: "https://www.npmjs.com/package/delentia-mcp",
    hrefLabel: { en: "npm", th: "npm" },
  },
]

export default function ProductsPage() {
  const { language } = useLanguage()
  const pathname = usePathname()
  const locale: Locale = (getLocaleFromPathname(pathname) || language) === "th" ? "th" : "en"
  const isTh = locale === "th"
  const c = thc(locale)

  // Round 120M (item 5): same words as before, rebuilt on the home page's parts (one column, hairline
  // grid, one accent). No card shadows and no hover motion.
  return (
    <PageShell locale={locale}>
      <PageHero
        locale={locale}
        title={isTh ? "สิ่งที่ติดตั้งและใช้ได้ตอนนี้" : "What you can install and use today"}
        lead={isTh
          ? "สามชิ้น ทั้งหมดโอเพนซอร์ส ไม่มีบริการโฮสต์ ไม่มีราคา และไม่มีลูกค้าองค์กร"
          : "Three pieces, all open source. There is no hosted service, no price and no enterprise customer."}
      >
        <div className="st-actions">
          <ButtonLink locale={locale} href={DOWNLOAD_URL} primary>{isTh ? "ดาวน์โหลดสำหรับ Windows" : "Download for Windows"}</ButtonLink>
          <ButtonLink locale={locale} href={SOCIAL_LINKS.platformGithub}>{isTh ? "ดูโค้ดบน GitHub" : "Read the code on GitHub"}</ButtonLink>
        </div>
      </PageHero>

      <Section
        locale={locale}
        id="pieces"
        title={isTh ? "สามชิ้น และแต่ละชิ้นทำอะไร" : "The three pieces, and what each does"}
      >
        <div className="sg-ways">
          {products.map((product) => (
            <div key={product.id}>
              <h3>{product.title}</h3>
              <p className={`st-tag ${c}`}>{isTh ? product.tag.th : product.tag.en}</p>
              <p className={c}>{isTh ? product.desc.th : product.desc.en}</p>
              <ul className="st-list">
                {product.features.map((feature) => (
                  <li key={feature.en} className={c}>{isTh ? feature.th : feature.en}</li>
                ))}
              </ul>
              <code className="st-cmd">{product.install}</code>
              <a href={product.href} target="_blank" rel="noopener noreferrer" className={c}>
                {isTh ? `${product.title} บน ${product.hrefLabel.th}` : `${product.title} on ${product.hrefLabel.en}`}
              </a>
            </div>
          ))}
        </div>
      </Section>

      <Section
        locale={locale}
        id="withdrawn"
        title={isTh ? "สิ่งที่หน้านี้เคยแสดง และถอนไปแล้ว" : "What this page used to show, and why it is gone"}
        lead={isTh
          ? "Delentia Platform สำหรับทดสอบ, Delentia AI และ SignedAI แบบ API ไม่ได้เปิดให้บริการตามที่บรรยายไว้ จึงถูกถอนออก แนวคิดของมันอยู่ในรันไทม์โอเพนซอร์สแล้ว เช่น คณะลูกขุน SignedAI เป็นส่วนหนึ่งของ Delentia OS"
          : "A Delentia Platform for testing, Delentia AI, and SignedAI as an API were not offered as described, so they were withdrawn. Their ideas live in the open-source runtime: the SignedAI jury, for example, is a part of Delentia OS."}
      >
        <div className="st-actions">
          <ButtonLink locale={locale} href={localeHref(locale, "/benchmark")}>{isTh ? "ดูสิ่งที่วัดแล้ว" : "See what is measured"}</ButtonLink>
          <ButtonLink locale={locale} href={localeHref(locale, "/pricing")}>{isTh ? "วิธีใช้และสิ่งที่ยังไม่มี" : "How to use it, and what does not exist"}</ButtonLink>
          <ButtonLink locale={locale} href={localeHref(locale, "/products/signed-ai")}>{isTh ? "คณะลูกขุน SignedAI" : "The SignedAI jury"}</ButtonLink>
        </div>
      </Section>
    </PageShell>
  )
}
