// Sections below the hero (Round 120I). Server-safe; the receipt and the thread are client islands.
// Each section that the signature thread passes carries data-node="l" or "r": the side the thread runs on.
import Image from "next/image"
import Link from "next/link"
import { Download } from "lucide-react"
import { HOME_COPY, DOWNLOAD_URL, DEMO_URL } from "@/lib/home-copy"

type P = { locale: "en" | "th" }
const th = (locale: string) => (locale === "th" ? "font-thai" : "")

export function DeskShotSection({ locale }: P) {
  const t = HOME_COPY[locale]
  return (
    <section className="sg-blk" data-node="r" aria-labelledby="desk-title" lang={locale}>
      <div className="sg-wrap">
        <p className={`sg-kick ${th(locale)}`}>{t.s2k}</p>
        <h2 id="desk-title" className={`sg-h2 ${th(locale)}`}>{t.s2t}</h2>
        <p className={`sg-lead ${th(locale)}`}>{t.s2p}</p>
        <div className="sg-shot">
          <Image
            src={locale === "th" ? "/images/desk/approvals-plan-th.webp" : "/images/desk/approvals-plan-en.webp"}
            alt={t.shotAlt}
            width={1360}
            height={992}
            sizes="(min-width: 1120px) 1056px, 100vw"
          />
        </div>
      </div>
    </section>
  )
}

export function HowItWorksSection({ locale }: P) {
  const t = HOME_COPY[locale]
  const steps = [[t.st1, t.sp1], [t.st2, t.sp2], [t.st3, t.sp3]]
  return (
    <section id="how" className="sg-blk" data-node="l" aria-labelledby="how-title" lang={locale}>
      <div className="sg-wrap">
        <h2 id="how-title" className={`sg-h2 ${th(locale)}`}>{t.s3t}</h2>
        <p className={`sg-lead ${th(locale)}`}>{t.s3p}</p>
        <ol className="sg-steps">
          {steps.map(([h, p]) => (
            <li key={h}>
              <h3 className={th(locale)}>{h}</h3>
              <p className={th(locale)}>{p}</p>
            </li>
          ))}
        </ol>
        <p className="sg-cycle">{t.s3m}</p>
      </div>
    </section>
  )
}

export function RulesSection({ locale }: P) {
  const t = HOME_COPY[locale]
  return (
    <section className="sg-blk" data-node="r" aria-labelledby="rules-title" lang={locale}>
      <div className="sg-wrap">
        <h2 id="rules-title" className={`sg-h2 ${th(locale)}`}>{t.s4t}</h2>
        <p className={`sg-lead ${th(locale)}`}>{t.s4p}</p>
        <div className="sg-rules">
          {t.rules.map(([k, text]) => (
            <div key={text}>
              <b className={`sg-tag ${k}`}>{k}</b>
              <span className={th(locale)}>{text}</span>
            </div>
          ))}
        </div>
        <p className={`sg-note ${th(locale)}`}>{t.s4n}</p>
      </div>
    </section>
  )
}

export function WaysSection({ locale }: P) {
  const t = HOME_COPY[locale]
  const prefix = locale === "th" ? "/th" : "/en"
  const href = (h: string) => (h.startsWith("/") ? `${prefix}${h}` : h)
  return (
    <section className="sg-blk" data-node="r" aria-labelledby="ways-title" lang={locale}>
      <div className="sg-wrap">
        <h2 id="ways-title" className={`sg-h2 ${th(locale)}`}>{t.s6t}</h2>
        <p className={`sg-lead ${th(locale)}`}>{t.s6p}</p>
        <div className="sg-ways">
          {t.ways.map((w) => (
            <div key={w.t} className={w.off ? "off" : ""}>
              <h3 className={th(locale)}>{w.t}</h3>
              <p className={th(locale)}>{w.p}</p>
              {w.href.startsWith("?") ? (
                // opens the site-wide Follow dialog; the link form keeps working with scripts off
                <a
                  href={`${prefix}${w.href}`}
                  className={th(locale)}
                  onClick={(e) => { e.preventDefault(); window.dispatchEvent(new Event("open-waitlist")) }}
                >
                  {w.c}
                </a>
              ) : w.href.startsWith("http") ? (
                <a href={w.href} target="_blank" rel="noopener noreferrer" className={th(locale)}>{w.c}</a>
              ) : (
                <Link href={href(w.href)} className={th(locale)}>{w.c}</Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ReadFurtherSection({ locale }: P) {
  const t = HOME_COPY[locale]
  const prefix = locale === "th" ? "/th" : "/en"
  return (
    <section className="sg-blk" data-node="l" aria-labelledby="deep-title" lang={locale}>
      <div className="sg-wrap">
        <h2 id="deep-title" className={`sg-h2 ${th(locale)}`}>{t.s7t}</h2>
        <p className={`sg-lead ${th(locale)}`}>{t.s7p}</p>
        <div className="sg-ways">
          {t.deep.map((d) => (
            <div key={d.t}>
              <h3 className={th(locale)}>{d.t}</h3>
              <p className={th(locale)}>{d.p}</p>
              {d.href.startsWith("http") ? (
                <a href={d.href} target="_blank" rel="noopener noreferrer" className={th(locale)}>{d.c}</a>
              ) : (
                <Link href={`${prefix}${d.href}`} className={th(locale)}>{d.c}</Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalSection({ locale }: P) {
  const t = HOME_COPY[locale]
  return (
    <section id="final" className="sg-blk sg-final" aria-labelledby="final-title" lang={locale}>
      <div className="sg-wrap">
        <h2 id="final-title" className={`sg-h2 ${th(locale)}`}>{t.s8t}</h2>
        <p className={`sg-lead ${th(locale)}`}>{t.s8p}</p>
        <div className="sg-ctas">
          <a className={`sg-btn primary ${th(locale)}`} id="final-dl" href={DOWNLOAD_URL}>
            <Download className="h-4 w-4" aria-hidden="true" />
            {t.dl}
          </a>
          <a className={`sg-btn ${th(locale)}`} href={DEMO_URL} target="_blank" rel="noopener noreferrer">{t.demo}</a>
        </div>
        {/* where the page's signature ends: the pen writes these words last (Round 120K) */}
        <p className={`sg-end ${th(locale)}`} data-thread-end>
          <span className="sg-end-seal" aria-hidden="true">
            <svg viewBox="0 0 40 40"><rect x="9" y="18" width="22" height="14" rx="1.5" fill="#0e1611" /><rect x="9" y="23" width="22" height="3.5" fill="#80c961" /><circle cx="16" cy="13" r="3.6" fill="none" stroke="#0e1611" strokeWidth="2.4" /><circle cx="24" cy="13" r="3.6" fill="none" stroke="#0e1611" strokeWidth="2.4" /></svg>
          </span>
          <span className="sg-end-words" data-end-words>
            <button type="button" onClick={() => window.dispatchEvent(new Event("open-waitlist"))}>{t.endRegister}</button>
            <span className="or"> {t.endOr} </span>
            <a href={DOWNLOAD_URL}>{t.endDownload}</a>
          </span>
        </p>
      </div>
    </section>
  )
}
