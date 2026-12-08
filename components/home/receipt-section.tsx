"use client"

// "A receipt, not a promise": real audit rows from one run of the model-free demo (lib/demo-receipt.json,
// made with `delentia demo run edit --scripted` and `demo approve ... --scripted` on 8 December 2026),
// and the real output of `delentia audit-chain verify` on that database, intact and with row 19 edited.
import { useState } from "react"
import { HOME_COPY } from "@/lib/home-copy"
import RECEIPT from "@/lib/demo-receipt.json"

const short = (h: string) => `${h.slice(0, 8)}…${h.slice(-8)}`

export function ReceiptSection({ locale }: { locale: "en" | "th" }) {
  const t = HOME_COPY[locale]
  const [full, setFull] = useState(false)
  const [bad, setBad] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const thf = locale === "th" ? "font-thai" : ""

  const hash = (h: string, cls: string) => (
    <code
      className={cls}
      tabIndex={0}
      title={h}
      data-match={hover === h ? "1" : undefined}
      onMouseEnter={() => setHover(h)}
      onMouseLeave={() => setHover(null)}
      onFocus={() => setHover(h)}
      onBlur={() => setHover(null)}
    >
      {full ? h : short(h)}
    </code>
  )

  return (
    <section id="receipt" className="sg-blk" data-node="l" aria-labelledby="receipt-title" lang={locale}>
      <div className="sg-wrap">
        <p className={`sg-kick ${thf}`}>{t.s5k}</p>
        <h2 id="receipt-title" className={`sg-h2 ${thf}`}>{t.s5t}</h2>
        <p className={`sg-lead ${thf}`}>{t.s5p}</p>
        <div className="sg-table" data-full={full ? "1" : undefined} tabIndex={0} role="region" aria-label={t.s5t}>
          <table>
            <thead>
              <tr>{t.cols.map((c) => <th key={c} scope="col" className={thf}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {RECEIPT.rows.map((r) => (
                <tr key={r.seq} data-seq={r.seq} className={[r.seq === 19 ? "key" : "", r.seq === 19 && bad ? "tampered" : ""].join(" ").trim() || undefined}>
                  <td className="seq">{r.seq}</td>
                  <td className={thf}>
                    {t.events[r.seq]}
                    <time dateTime={r.at}>{r.at.slice(11, 19)} UTC</time>
                  </td>
                  <td>{hash(r.prev, "prev")}</td>
                  <td>{hash(r.hash, "hash")}</td>
                  <td>{hash(r.sig, "sig")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`sg-linknote ${thf}`}>
          <span>{t.link}</span>
          <button type="button" className="sg-ghostbtn" aria-pressed={full} onClick={() => setFull((v) => !v)}>
            {full ? t.less : t.full}
          </button>
        </p>
        <div className="sg-term">
          <figure style={{ margin: 0 }}>
            <figcaption className={thf}>{t.verifyLabel}</figcaption>
            <pre data-broken={bad ? "1" : undefined} aria-live="polite">{bad ? RECEIPT.verify_tampered : RECEIPT.verify_ok}</pre>
          </figure>
          <button type="button" className={`sg-ghostbtn ${thf}`} aria-pressed={bad} onClick={() => setBad((v) => !v)} style={{ marginTop: 26 }}>
            {bad ? t.restore : t.tamper}
          </button>
        </div>
        <p className={`sg-signer ${thf}`}>
          {t.signer}: <code>{RECEIPT.pubkey}</code>
        </p>
        <p className={`sg-note ${thf}`}>{t.s5n}</p>
      </div>
    </section>
  )
}
