import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download } from "lucide-react"
import { getLocalePrefix } from "@/lib/i18n"
import { SITE_VERSION } from "@/lib/site-config"

type HeroServerProps = {
  locale: "en" | "th"
}

/* W2 (Round 120): one headline (the owner's approved sentence), one line under it, one download
   button, and a real screen of the Desk. The screenshot is the real Desk (Approvals page, a plan the
   governed loop made with a scripted model, waiting for one confirmation; nothing in it has run). */
export function HeroServer({ locale }: HeroServerProps) {
  const localePrefix = getLocalePrefix(locale)
  const isThai = locale === "th"
  const copy = isThai
    ? {
        eyebrow: "Delentia AI agent runtime · โอเพนซอร์ส · รันบนเครื่องของคุณ",
        titleA: "AI เสนออนาคตได้",
        titleB: "แต่มนุษย์เป็นผู้กำหนดว่าอนาคตใดได้รับอนุญาตให้เกิดขึ้นจริง",
        subtitle:
          "โมเดลเป็นผู้เสนอ กฎและลายเซ็นของคุณเป็นผู้ตัดสิน และทุกการกระทำที่ผ่านวงจรควบคุมทิ้งบันทึกที่ตรวจย้อนหลังได้",
        download: "ดาวน์โหลดสำหรับ Windows",
        demo: "ลองเดโม 2 นาที ไม่ต้องมีโมเดล",
        meta: `รุ่น ${SITE_VERSION} · ฟรี · งานทดลอง: ยังไม่มีผลยืนยันว่าทำให้โมเดลเก่งขึ้น`,
        measured: "อะไรวัดแล้ว อะไรยังไม่ได้วัด",
        shotAlt:
          "หน้าอนุมัติของ Delentia Desk: แผน 2 ขั้น (ลบไฟล์หนึ่งไฟล์ และส่งไฟล์ออกไปยังโฟลเดอร์ที่ใช้ร่วมกัน) รอการยืนยันครั้งเดียว ยังไม่มีขั้นใดถูกรัน",
        shotCaption: "ภาพจริงจาก Delentia Desk: แผนรอคุณยืนยันครั้งเดียว ก่อนหน้านั้นไม่มีอะไรรัน",
      }
    : {
        eyebrow: "Delentia AI agent runtime · open source · runs on your machine",
        titleA: "AI may propose the future.",
        titleB: "The Architect governs what is allowed to become reality.",
        subtitle:
          "The model proposes. Your rules and your signature decide. Every action that passes the governed loop leaves a record you can verify.",
        download: "Download for Windows",
        demo: "Try the 2-minute demo, no model needed",
        meta: `Version ${SITE_VERSION} · free · experimental: no result yet shows it makes a model better at tasks`,
        measured: "What is measured, and what is not",
        shotAlt:
          "The Approvals page of the Delentia Desk: a two-step plan (delete one file, send one file to the shared folder) waits for one confirmation; no step has run.",
        shotCaption: "A real Desk screen: the plan waits for one confirmation. Nothing has run before it.",
      }

  return (
    <section id="hero" data-main-section="hero" aria-label="Hero" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(104,176,74,0.16),transparent_60%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-300 px-4 pt-28 pb-16 sm:px-6 sm:pt-36 lg:px-8 lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className={`text-xs font-medium tracking-wide text-muted-foreground ${isThai ? "font-thai" : "font-mono uppercase"}`}>
            {copy.eyebrow}
          </p>
          <h1
            className={`mt-6 font-medium text-foreground ${
              isThai
                ? "font-thai text-[2.1rem] leading-[1.25] sm:text-5xl sm:leading-[1.2]"
                : "font-display text-[2.4rem] leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-7xl"
            }`}
          >
            <span className="block">{copy.titleA}</span>
            <span className={`mt-3 block text-muted-foreground ${isThai ? "text-[1.35rem] leading-normal sm:text-3xl" : "text-[1.45rem] leading-tight tracking-[-0.02em] sm:text-3xl lg:text-4xl"}`}>
              {copy.titleB}
            </span>
          </h1>
          <p className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg ${isThai ? "font-thai" : ""}`}>
            {copy.subtitle}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://github.com/delentia-labs/Delentia-OS/releases/latest/download/Delentia-Setup.exe"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand/90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {copy.download}
            </a>
            <a
              href="https://github.com/delentia-labs/Delentia-OS#try-it-in-two-minutes-no-model-no-api-key"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              {copy.demo}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            {copy.meta} ·{" "}
            <Link href={`${localePrefix}/benchmark`} className="underline underline-offset-4 hover:text-foreground">
              {copy.measured}
            </Link>
          </p>
        </div>

        <figure className="mx-auto mt-14 max-w-5xl lg:mt-20">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]">
            <Image
              src={isThai ? "/images/desk/approvals-plan-th.webp" : "/images/desk/approvals-plan-en.webp"}
              alt={copy.shotAlt}
              width={1360}
              height={992}
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className={`mt-4 text-center text-sm text-muted-foreground ${isThai ? "font-thai" : ""}`}>{copy.shotCaption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
