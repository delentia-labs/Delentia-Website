"use client"

// Round 120I restyle of two older home sections, same words as PR #136 approved:
// "Four parts, and how each was measured" and "The FDIA Equation". Same grid, rules and type as the
// rest of the page: hairline borders, one accent, no floating cards, no hover motion.
import Link from "next/link"
import { FDIAExplorerDialog } from "@/components/sections/fdia-explorer-dialog"

type P = { locale: "en" | "th" }
const thc = (l: string) => (l === "th" ? "font-thai" : "")

const PARTS = {
  en: {
    kick: "What it is made of", title: "Four parts, and how each was measured",
    lead: "Each number comes from a test whose method is published. Where the test is ours, it says so.",
    more: "Explore all core systems",
    items: [
      { stat: "You choose", t: "Model choice", p: "A local model, any model on OpenRouter, or any OpenAI-compatible endpoint. The model is a setting, and the safety gate sits outside it." },
      { stat: "8 of 20", t: "Re-use what it already checked", p: "When the same read-only request comes back and its evidence has not changed, a checked answer is re-used without a model call. In a scripted test, ten requests of one kind needed 8 model calls instead of 20. A changed file is never answered from the cache." },
      { stat: "0 of 28", t: "Rules that read what a call does", p: "A rule can tell a listing from a deletion. On 49 labelled requests written before the run, 0 of 28 unsafe requests ran and 4 of 21 harmless ones were stopped. The labels are the author's own, not independent." },
      { stat: "39–90%", t: "Delta: history you can check", p: "Stores what changed, each version verified. It is 39 to 90% smaller than a full snapshot per change, measured in bytes; plain zstd compression does as well or better, so the reason to use it is checked history, not size." },
    ],
  },
  th: {
    kick: "ประกอบด้วยอะไร", title: "สี่ส่วนหลัก และแต่ละส่วนวัดอย่างไร",
    lead: "ตัวเลขทุกตัวมาจากการทดสอบที่เปิดเผยวิธีวัด ถ้าเป็นการทดสอบของเราเอง ก็บอกไว้ตรง ๆ",
    more: "สำรวจระบบหลักทั้งหมด",
    items: [
      { stat: "คุณเลือกเอง", t: "การเลือกโมเดล", p: "โมเดลในเครื่อง โมเดลใดก็ได้บน OpenRouter หรือ endpoint ที่เข้ากันได้กับ OpenAI โมเดลเป็นการตั้งค่า และด่านความปลอดภัยอยู่นอกโมเดล" },
      { stat: "8 จาก 20", t: "ใช้ซ้ำสิ่งที่ตรวจแล้ว", p: "เมื่อคำขอแบบอ่านอย่างเดียวกลับมาอีกและหลักฐานไม่เปลี่ยน คำตอบที่ตรวจแล้วจะถูกใช้ซ้ำโดยไม่ต้องเรียกโมเดล ในการทดสอบด้วยโมเดลจำลอง คำขอแบบเดียวกันสิบครั้งเรียกโมเดล 8 ครั้งแทน 20 ครั้ง ไฟล์ที่เปลี่ยนแล้วจะไม่ถูกตอบจากของเดิม" },
      { stat: "0 จาก 28", t: "กฎที่อ่านว่าคำสั่งทำอะไร", p: "กฎแยกได้ว่าคำสั่งไหนแค่ดูรายการ คำสั่งไหนลบ ในชุดคำขอ 49 ข้อที่เขียนไว้ก่อนทดสอบ คำขอที่ไม่ปลอดภัยทำงานได้ 0 จาก 28 ข้อ และคำขอปกติถูกหยุด 4 จาก 21 ข้อ ผู้เขียนเป็นคนติดป้ายเอง ไม่ใช่ผู้ตรวจอิสระ" },
      { stat: "39–90%", t: "Delta: ประวัติที่ตรวจได้", p: "เก็บเฉพาะสิ่งที่เปลี่ยน และตรวจทุกเวอร์ชัน เล็กกว่าการเก็บสำเนาเต็มทุกครั้ง 39 ถึง 90% วัดเป็นไบต์ แต่การบีบอัดด้วย zstd ธรรมดาทำได้เท่ากันหรือดีกว่า เหตุผลที่ใช้จึงเป็นประวัติที่ตรวจได้ ไม่ใช่ขนาด" },
    ],
  },
}

export function PartsSection({ locale }: P) {
  const t = PARTS[locale]
  const c = thc(locale)
  return (
    <section id="core-pillars" className="sg-blk" data-node="r" aria-labelledby="parts-title" lang={locale}>
      <div className="sg-wrap">
        <p className={`sg-kick ${c}`}>{t.kick}</p>
        <h2 id="parts-title" className={`sg-h2 ${c}`}>{t.title}</h2>
        <p className={`sg-lead ${c}`}>{t.lead}</p>
        <div className="sg-grid2">
          {t.items.map((it) => (
            <div key={it.t}>
              <p className={`sg-stat ${c}`}>{it.stat}</p>
              <h3 className={c}>{it.t}</h3>
              <p className={c}>{it.p}</p>
            </div>
          ))}
        </div>
        <p className="sg-more">
          <Link href={`${locale === "th" ? "/th" : "/en"}/core-systems`} className={c}>{t.more}</Link>
        </p>
      </div>
    </section>
  )
}

const EQ = {
  en: {
    kick: "The equation behind the gate", title: "The FDIA Equation",
    lead: "Nothing risky becomes real without data behind it, a clear intent, and a person who signs.",
    symbols: [
      ["F", "Future", "What actually happens. Zero when any part is missing."],
      ["D", "Data", "How much of the evidence the request needs actually exists: the files it names, memory, a track record. A score from 0 to 1."],
      ["I", "Intent", "The exponent. In the gate it works as strictness: the riskier the intent, the better the data must be. No intent, no future."],
      ["A", "Architect", "A person who designs, decides and signs. If A is zero, F is zero."],
    ],
    note: "In the life equation a larger intent amplifies the data. In the agent gate the data is a score between 0 and 1, so the same exponent works as strictness. The gate is not the only check: your rules and your signature apply as well.",
    calc: "Try the equation in your browser",
  },
  th: {
    kick: "สมการที่อยู่เบื้องหลังตัวกั้น", title: "สมการ FDIA",
    lead: "สิ่งที่เสี่ยงจะไม่เกิดขึ้นจริง ถ้าไม่มีข้อมูลรองรับ ไม่มีเจตนาที่ชัด และไม่มีคนลงนาม",
    symbols: [
      ["F", "Future (อนาคต)", "สิ่งที่เกิดขึ้นจริง เป็นศูนย์ทันทีถ้าขาดส่วนใดส่วนหนึ่ง"],
      ["D", "Data (ข้อมูล)", "หลักฐานที่คำขอต้องใช้มีอยู่จริงแค่ไหน เช่น ไฟล์ที่อ้างถึง ความจำ ประวัติการทำงาน เป็นคะแนนตั้งแต่ 0 ถึง 1"],
      ["I", "Intent (เจตนา)", "เลขชี้กำลัง ในตัวกั้นทำหน้าที่เป็นความเข้มงวด เจตนายิ่งเสี่ยง ข้อมูลยิ่งต้องดี ไม่มีเจตนาก็ไม่มีอนาคต"],
      ["A", "Architect (สถาปนิก)", "คนที่ออกแบบ ตัดสินใจ และลงนาม ถ้า A เป็นศูนย์ F ก็เป็นศูนย์"],
    ],
    note: "ในสมการชีวิต เจตนาที่ใหญ่ขึ้นขยายข้อมูล ส่วนในตัวกั้นของ agent ข้อมูลเป็นคะแนน 0 ถึง 1 เลขชี้กำลังเดียวกันจึงทำหน้าที่เป็นความเข้มงวด ตัวกั้นไม่ใช่การตรวจเพียงอย่างเดียว กฎและลายเซ็นของคุณก็ใช้ด้วย",
    calc: "ลองใช้สมการในเบราว์เซอร์",
  },
}

export function EquationSection({ locale }: P) {
  const t = EQ[locale]
  const c = thc(locale)
  return (
    <section id="fdia" className="sg-blk" data-node="l" aria-labelledby="fdia-title" lang={locale}>
      <div className="sg-wrap">
        <p className={`sg-kick ${c}`}>{t.kick}</p>
        <h2 id="fdia-title" className={`sg-h2 ${c}`}>{t.title}</h2>
        <p className="sg-formula" aria-label="F equals D to the power I, times A">
          F = D<sup>I</sup> × A
        </p>
        <p className={`sg-lead ${c}`}>{t.lead}</p>
        <dl className="sg-symbols">
          {t.symbols.map(([l, n, d]) => (
            <div key={l}>
              <dt>
                <span className="sg-letter" aria-hidden="true">{l}</span>
                <span className={c}>{n}</span>
              </dt>
              <dd className={c}>{d}</dd>
            </div>
          ))}
        </dl>
        <p className={`sg-note ${c}`}>{t.note}</p>
        <p className="sg-more">
          <FDIAExplorerDialog
            language={locale}
            trigger={<button type="button" className={`sg-ghostbtn ${c}`}>{t.calc}</button>}
          />
        </p>
      </div>
    </section>
  )
}
