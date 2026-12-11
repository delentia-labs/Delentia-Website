"use client"

// Round 120M (item 2). Replaces the waitlist form: there is no sign-up today, so this page collects
// nothing. It says so and points to the three things that exist: release notifications on GitHub,
// the call for testers, and the download. The old form (waitlist-modal.tsx, waitlist-cta-button.tsx, waitlist-action.ts) was
// moved to _archive/unused-components/waitlist-2026-12-11 (2026-12-11), so it can come back the day a real sign-up exists.
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { DOWNLOAD_URL } from "@/lib/home-copy"

const REPO = "https://github.com/delentia-labs/Delentia-OS"
const TESTERS = "https://github.com/delentia-labs/Delentia-OS/discussions/298"

const COPY = {
  en: {
    title: "Follow Delentia",
    lead: "There is no sign-up yet, and this page does not collect your email. To hear about new releases, or to try it before anyone else, use one of these.",
    ways: [
      {
        t: "Get told about each release",
        p: "On GitHub, open the repository and choose Watch, then Custom, then Releases. GitHub sends the notice; we never see your address.",
        c: "Open the repository on GitHub",
        href: REPO,
      },
      {
        t: "Test it and tell us what broke",
        p: "The call for early testers: install it, try to get past the approval gate, and report what happened.",
        c: "Read the call for testers",
        href: TESTERS,
      },
      {
        t: "Install it now",
        p: "The Windows installer of the current release. Free, open source, runs on your own computer.",
        c: "Download for Windows",
        href: DOWNLOAD_URL,
      },
    ],
    close: "Close",
  },
  th: {
    title: "ติดตาม Delentia",
    lead: "ตอนนี้ยังไม่มีระบบลงทะเบียน และหน้านี้ไม่เก็บอีเมลของคุณ ถ้าอยากรู้เมื่อมีรุ่นใหม่ หรืออยากลองก่อนใคร ใช้ช่องทางด้านล่างได้เลย",
    ways: [
      {
        t: "รับแจ้งเตือนเมื่อออกรุ่นใหม่",
        p: "เปิดหน้า repository บน GitHub กด Watch แล้วเลือก Custom และ Releases GitHub เป็นผู้ส่งแจ้งเตือน เราไม่เห็นอีเมลของคุณ",
        c: "เปิดหน้า repository บน GitHub",
        href: REPO,
      },
      {
        t: "ทดสอบแล้วบอกเราว่าอะไรพัง",
        p: "ประกาศหาผู้ทดสอบรุ่นแรก ติดตั้ง ลองฝ่าด่านขออนุมัติ แล้วเล่าว่าเกิดอะไรขึ้น",
        c: "อ่านประกาศหาผู้ทดสอบ",
        href: TESTERS,
      },
      {
        t: "ติดตั้งได้เลยตอนนี้",
        p: "ตัวติดตั้งสำหรับ Windows ของรุ่นปัจจุบัน ใช้ฟรี เป็นโอเพนซอร์ส รันบนคอมพิวเตอร์ของคุณเอง",
        c: "ดาวน์โหลดสำหรับ Windows",
        href: DOWNLOAD_URL,
      },
    ],
    close: "ปิด",
  },
}

interface FollowDialogProps {
  isOpen: boolean
  onClose: () => void
  locale: "en" | "th"
}

export function FollowDialog({ isOpen, onClose, locale }: FollowDialogProps) {
  const t = COPY[locale]
  const thc = locale === "th" ? "font-thai" : ""
  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="max-w-lg gap-0 border-border bg-background p-0 text-foreground" lang={locale}>
        <div className="border-b border-border px-6 pb-4 pt-6">
          <DialogTitle className={`text-xl font-semibold tracking-tight ${thc}`}>{t.title}</DialogTitle>
          <DialogDescription className={`mt-2 text-[15px] leading-relaxed text-muted-foreground ${thc}`}>
            {t.lead}
          </DialogDescription>
        </div>
        <ul className="divide-y divide-border">
          {t.ways.map((w) => (
            <li key={w.t} className="px-6 py-4">
              <h3 className={`text-[15px] font-semibold ${thc}`}>{w.t}</h3>
              <p className={`mt-1 text-sm leading-relaxed text-muted-foreground ${thc}`}>{w.p}</p>
              <a
                href={w.href}
                {...(w.href.startsWith("http") && !w.href.endsWith(".exe") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`mt-2 inline-block text-sm font-medium underline decoration-brand underline-offset-4 hover:decoration-2 ${thc}`}
              >
                {w.c}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex justify-end border-t border-border px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className={`rounded-full border border-border px-4 py-1.5 text-sm font-medium hover:bg-muted ${thc}`}
          >
            {t.close}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
