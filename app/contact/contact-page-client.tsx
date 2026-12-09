"use client"

import ContactForm from "@/components/contact-form"
import { useLanguage } from "@/components/language-provider"
import { getFunnelIntent } from "@/lib/funnel"
import { GENERAL_CONTACT_EMAIL, GENERAL_CONTACT_MAILTO } from "@/lib/contact"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname, useSearchParams } from "next/navigation"
import { PageShell, PageHero, Section, localeHref, thc, type Locale } from "@/components/site/page-parts"

// Round 120N (P1): on the shared parts. Removed: the Discord invite (not a channel anyone answers today;
// GitHub Discussions is), and the Careers block (there are no openings: it is a one-person project).
const DISCUSSIONS = "https://github.com/delentia-labs/Delentia-OS/discussions"
const SECURITY = "https://github.com/delentia-labs/Delentia-OS/security/advisories/new"

export default function ContactPageClient() {
  const { language } = useLanguage()
  const pathname = usePathname()
  const locale: Locale = (getLocaleFromPathname(pathname) || language) === "th" ? "th" : "en"
  const isTh = locale === "th"
  const c = thc(locale)
  const searchParams = useSearchParams()
  const funnelIntent = getFunnelIntent(locale, searchParams.get("context"))

  const ways = [
    { t: isTh ? "อีเมล" : "Email", p: isTh ? "ถึงผู้ก่อตั้งโดยตรง" : "Straight to the founder", label: GENERAL_CONTACT_EMAIL, href: GENERAL_CONTACT_MAILTO },
    { t: isTh ? "คำถามและการติดตั้ง" : "Questions and installs", p: isTh ? "ถามในที่สาธารณะ คนอื่นได้อ่านคำตอบด้วย" : "Ask in public, so others can read the answer", label: "GitHub Discussions", href: DISCUSSIONS },
    { t: isTh ? "ช่องโหว่ความปลอดภัย" : "Security issues", p: isTh ? "รายงานแบบส่วนตัวผ่าน GitHub อย่าโพสต์ในที่สาธารณะ" : "Report privately through GitHub. Please do not post them in public", label: isTh ? "รายงานช่องโหว่" : "Report a vulnerability", href: SECURITY },
  ]

  return (
    <PageShell locale={locale}>
      <PageHero
        locale={locale}
        title={isTh ? "ติดต่อ" : "Contact"}
        lead={isTh
          ? "Delentia Labs คือคนคนเดียวในกรุงเทพฯ ข้อความทุกฉบับผู้ก่อตั้งอ่านเอง อาจใช้เวลาตอบสักระยะ"
          : "Delentia Labs is one person in Bangkok. The founder reads every message himself; a reply can take a while."}
      >
        {funnelIntent ? (
          <p role="note" className={`sg-note ${c}`}><strong>{funnelIntent.title}</strong> {funnelIntent.description}</p>
        ) : null}
      </PageHero>

      <Section locale={locale} id="ways" title={isTh ? "ช่องทาง" : "Ways to reach us"}>
        <div className="sg-grid2">
          {ways.map((w) => (
            <div key={w.t}>
              <h3 className={c}>{w.t}</h3>
              <p className={c}>{w.p}</p>
              <p className={`sg-more ${c}`}><a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{w.label}</a></p>
            </div>
          ))}
          <div>
            <h3 className={c}>{isTh ? "ทำงานร่วมกัน" : "Work together"}</h3>
            <p className={c}>{isTh ? "Pilot กับ design partner บนงานจริงหนึ่งงาน" : "A design-partner pilot on one real workflow"}</p>
            <p className={`sg-more ${c}`}><a href={localeHref(locale, "/pricing")}>{isTh ? "รายละเอียด" : "How it works"}</a></p>
          </div>
        </div>
      </Section>

      <Section locale={locale} id="form" title={isTh ? "ส่งข้อความ" : "Send a message"}>
        <div className="st-form">
          <ContactForm
            language={locale}
            initialContext={funnelIntent?.context ?? "contact"}
            initialValues={{
              subject: funnelIntent?.subject ?? "",
              message: funnelIntent?.message ?? "",
            }}
          />
        </div>
      </Section>
    </PageShell>
  )
}
