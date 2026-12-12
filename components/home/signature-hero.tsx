"use client"

// The home hero (Round 120I). Every word is rendered here, on the server too; the three.js scene is
// loaded after the page is idle and only moves things. Without WebGL the rule cards show as a list and
// the headline keeps a drawn underline, so nothing is lost.
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Download } from "lucide-react"
import { HOME_COPY, DOWNLOAD_URL, DEMO_URL, type Kind } from "@/lib/home-copy"
import type { HeroScene } from "@/lib/signature/hero-scene"
import "./home.css"

export function SignatureHero({ locale }: { locale: "en" | "th" }) {
  const t = HOME_COPY[locale]
  const prefix = locale === "th" ? "/th" : "/en"
  const ref = useRef<HTMLElement>(null)
  const scene = useRef<HeroScene | null>(null)
  const [mode, setMode] = useState<"wait" | "on" | "off">("wait")

  useEffect(() => {
    const hero = ref.current
    if (!hero) return
    let cancelled = false
    const start = () => {
      import("@/lib/signature/hero-scene")
        .then(({ mountSignatureHero }) => {
          if (cancelled) return
          const s = mountSignatureHero(hero, { run: t.run, never: t.never, ask: t.ask })
          scene.current = s
          setMode(s ? "on" : "off")
        })
        .catch(() => { if (!cancelled) setMode("off") })
    }
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    const handle = idle ? idle(start, { timeout: 1200 }) : window.setTimeout(start, 300)
    return () => {
      cancelled = true
      if (!idle) window.clearTimeout(handle)
      scene.current?.destroy()
      scene.current = null
    }
  }, [locale, t.run, t.never, t.ask])

  const onView = (e: React.MouseEvent) => {
    const target = document.getElementById("receipt")
    if (!target) return
    e.preventDefault()
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    const row = target.querySelector('tr[data-seq="19"]')
    row?.classList.add("flash")
    window.setTimeout(() => row?.classList.remove("flash"), 2400)
  }

  const card = (k: Kind, extra?: React.ReactNode) => (
    <li className="sg-card" data-card={k} data-k={k}>
      <span>
        <b className={`sg-tag ${k} font-mono`}>{k}</b>
        <span data-text className={locale === "th" ? "font-thai" : "font-mono"}>{t[k]}</span>
      </span>
      {k === "never" && <em>{t.refused}</em>}
      {k === "ask" && <em>{t.waiting}</em>}
      {extra}
    </li>
  )

  return (
    <section ref={ref} id="hero" className="sg-hero" data-scene={mode} aria-labelledby="hero-title">
      <canvas aria-hidden="true" />
      <div className="sg-hero-inner">
        <div className="sg-copy">
          <p className="sg-brand">{t.brand}</p>
          <h1 id="hero-title" className={`sg-h1 ${locale === "th" ? "font-thai" : "font-display"}`} lang={locale}>
            <span>{t.h1a}</span>
            <br />
            <span className="sg-sig sig">
              {t.h1b}
              <svg className="sg-underline" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 12 C 30 2, 50 18, 80 9 S 130 4, 150 12 S 185 16, 198 6" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
          </h1>
          <p className={`sg-sub ${locale === "th" ? "font-thai" : ""}`}>{t.sub}</p>
          <p className={`sg-both ${locale === "th" ? "font-thai" : ""}`}>
            {t.both} <Link href={`${prefix}/both-directions`}>{t.bothLink}</Link>
          </p>
          <div className="sg-ctas">
            <a className="sg-btn primary" href={DOWNLOAD_URL}>
              <Download className="h-4 w-4" aria-hidden="true" />
              {t.dl}
            </a>
            <a className="sg-btn" href={DEMO_URL} target="_blank" rel="noopener noreferrer">{t.demo}</a>
          </div>
          <p className="sg-meta">
            {t.meta} · <Link href={`${prefix}/benchmark`}>{t.deep[2].t}</Link>
          </p>
        </div>
        <p className="sg-sr">{t.sr}</p>
        <ul className="sg-cards">
          {card("run")}
          {card("never")}
          {card(
            "ask",
            <button className="sg-hold" type="button" data-hold>
              <svg viewBox="0 0 22 22" aria-hidden="true"><circle className="bg" cx="11" cy="11" r="9" /><circle className="fg" cx="11" cy="11" r="9" /></svg>
              <span>
                <span className="l1">{t.hold}</span>
                <span className="l2">{t.holding}</span>
                <small>{t.auto}</small>
              </span>
            </button>,
          )}
        </ul>
        <div className="sg-signed" data-signed>
          <span>{t.signed}</span>
          <span className="rc">
            {t.receipt} · <a href="#receipt" onClick={onView}>{t.view}</a>
            {/* replay lives with the result it replays, away from the page thread's path (Round 120L) */}
            {mode === "on" && (
              <> · <button className="sg-replay" type="button" onClick={() => scene.current?.replay()}>{t.replay}</button></>
            )}
          </span>
        </div>
      </div>
      <span className="sg-start" data-thread-start aria-hidden="true" />
    </section>
  )
}
