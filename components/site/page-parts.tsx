// Round 120M (item 5): the parts an inner page is built from, so every page has the home page's column,
// rhythm and type. A number on a page goes through <Stat>, which will not render without a source.
import type { ReactNode } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import "@/components/site/site.css"

export type Locale = "en" | "th"
export const thc = (l: Locale) => (l === "th" ? "font-thai" : "")

export function PageShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    // The header and footer sit beside <main>, not inside it (axe: landmark-banner-is-top-level).
    <div className="min-h-screen bg-background" lang={locale}>
      <Navbar locale={locale} />
      <main id="main-content">
        {children}
        <div className="h-[var(--sg-space-3)]" aria-hidden="true" />
      </main>
      <Footer locale={locale} />
    </div>
  )
}

export function PageHero({ locale, title, lead, children }: { locale: Locale; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="st-hero">
      <div className="sg-wrap">
        <h1 className={`st-h1 ${thc(locale)}`} lang={locale}>{title}</h1>
        {lead ? <p className={`sg-lead ${thc(locale)}`}>{lead}</p> : null}
        {children}
      </div>
    </header>
  )
}

export function Section({ locale, id, title, lead, children }: { locale: Locale; id: string; title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="sg-blk" aria-labelledby={`${id}-title`} lang={locale}>
      <div className="sg-wrap">
        <h2 id={`${id}-title`} className={`sg-h2 ${thc(locale)}`}>{title}</h2>
        {lead ? <p className={`sg-lead ${thc(locale)}`}>{lead}</p> : null}
        {children}
      </div>
    </section>
  )
}

// A measured number. `source` is required: what was measured, by whom, when; `href` is the evidence.
export function Stat({ locale, value, title, children, source, href }: {
  locale: Locale; value: string; title: string; children?: ReactNode; source: string; href?: string
}) {
  return (
    <div>
      <p className={`sg-stat ${thc(locale)}`}>{value}</p>
      <h3 className={thc(locale)}>{title}</h3>
      {children ? <p className={thc(locale)}>{children}</p> : null}
      <span className={`st-src ${thc(locale)}`}>
        {href ? <a href={href} target="_blank" rel="noopener noreferrer">{source}</a> : source}
      </span>
    </div>
  )
}

export function ButtonLink({ href, primary, children, locale }: { href: string; primary?: boolean; children: ReactNode; locale: Locale }) {
  const cls = `sg-btn ${primary ? "primary" : ""} ${thc(locale)}`
  return href.startsWith("http")
    ? <a href={href} className={cls} {...(href.endsWith(".exe") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>
}

export function localeHref(locale: Locale, path: string) {
  return `${locale === "th" ? "/th" : "/en"}${path}`
}
