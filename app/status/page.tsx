import type { Metadata } from "next"
import { PageShell, PageHero, Section, thc, type Locale } from "@/components/site/page-parts"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"

// Live, honest status: each service is probed from the server when the page
// is rendered (cached for 60 s). There is no uptime history behind this page,
// so it shows the current check only and makes no availability claim.
export const revalidate = 60

const SERVICES = [
  { name: "Sovereign MCP (6 tools)", url: "https://delentia-sovereign-mcp.delentia.workers.dev/health" },
  { name: "FDIA gate", url: "https://delentia-fdia-mcp.delentia.workers.dev/health" },
  { name: "RCT-7", url: "https://delentia-rct7-mcp.delentia.workers.dev/health" },
  { name: "Delta compression", url: "https://delentia-delta-mcp.delentia.workers.dev/health" },
  { name: "JITNA", url: "https://delentia-jitna-mcp.delentia.workers.dev/health" },
]

type Probe = { name: string; ok: boolean; status: number | null; latencyMs: number | null; error?: string }

async function probe(name: string, url: string): Promise<Probe> {
  const started = Date.now()
  try {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) })
    return { name, ok: res.ok, status: res.status, latencyMs: Date.now() - started }
  } catch (err) {
    return { name, ok: false, status: null, latencyMs: null, error: err instanceof Error ? err.name : "error" }
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "Status — Live Health of Delentia Services",
    "สถานะระบบ — สุขภาพของบริการ Delentia ตอนนี้",
    "Current health of the deployed Delentia MCP services, checked live. No uptime history or SLA is claimed.",
    "สุขภาพของบริการ Delentia MCP ที่ deploy อยู่ ตรวจแบบสด ไม่อ้างประวัติ uptime หรือ SLA",
    "/status",
    ["status", "health", "uptime", "MCP"]
  )
}

export default async function StatusPage() {
  const locale: Locale = (await getRequestLocale()) === "th" ? "th" : "en"
  const isTh = locale === "th"
  const c = thc(locale)
  const results = await Promise.all(SERVICES.map((s) => probe(s.name, s.url)))
  const checkedAt = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC"
  const allUp = results.every((r) => r.ok)

  // Round 120N (P1): on the shared parts; the same live check
  return (
    <PageShell locale={locale}>
      <PageHero
        locale={locale}
        title={isTh ? "สถานะระบบ" : "Status"}
        lead={allUp
          ? isTh ? "ทุกบริการตอบสนองปกติ" : "All services responding"
          : isTh ? "บางบริการไม่ตอบสนอง" : "Some services are not responding"}
      />
      <Section locale={locale} id="services" title={isTh ? "MCP gateway บน Cloudflare Workers" : "The MCP gateway on Cloudflare Workers"}>
        <ul className="st-status">
          {results.map((r) => (
            <li key={r.name}>
              <span className={`st-dot ${r.ok ? "up" : "down"}`} aria-hidden="true" />
              <span className="st-status-name">{r.name}</span>
              <span className="st-status-val">
                {r.ok ? `${isTh ? "ตอบใน" : "answered in"} ${r.latencyMs} ms` : r.status ? `HTTP ${r.status}` : r.error ?? (isTh ? "ติดต่อไม่ได้" : "unreachable")}
              </span>
            </li>
          ))}
        </ul>
        <p className={`sg-note ${c}`}>
          {isTh
            ? `ตรวจล่าสุด ${checkedAt} จากเซิร์ฟเวอร์ของเว็บไซต์ (แคช 60 วินาที) หน้านี้แสดงเฉพาะผลตรวจ ณ ตอนนี้ ยังไม่มีประวัติ uptime และยังไม่มี SLA ตัวรันไทม์ Delentia OS รันบนเครื่องของคุณเอง จึงไม่อยู่ในหน้านี้`
            : `Last checked ${checkedAt} from this website's server (cached for 60 seconds). This page shows the current check only: there is no uptime history yet and no SLA is offered. The Delentia OS runtime runs on your own machine, so it is not on this page.`}
        </p>
      </Section>
    </PageShell>
  )
}
