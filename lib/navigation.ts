import type { Locale } from "@/lib/i18n"

export interface LocalizedCopy {
  en: string
  th: string
}

export interface NavLeafItem {
  id: string
  href: string
  label: LocalizedCopy
  description: LocalizedCopy
  badge?: string
}

export interface NavFeature {
  href: string
  eyebrow: LocalizedCopy
  title: LocalizedCopy
  description: LocalizedCopy
}

export type NavColumnStyle = "primary" | "secondary"

export interface NavColumn {
  header: LocalizedCopy
  style: NavColumnStyle
  items: NavLeafItem[]
  viewAll?: { href: string; label: LocalizedCopy }
}

export interface NavGroup {
  id: "solutions" | "products" | "technology" | "resources" | "company"
  label: LocalizedCopy
  summary: LocalizedCopy
  dropdownAlign: "left" | "right"
  desktopColumns: NavColumn[]
  feature?: NavFeature
  items: NavLeafItem[]
}

export interface ResourceTrack {
  id: "learn" | "validate" | "evaluate" | "build" | "track" | "adopt"
  label: LocalizedCopy
  summary: LocalizedCopy
  overview: LocalizedCopy
  items: NavLeafItem[]
}

export interface SearchIndexEntry {
  title: string
  description: string
  href: string
  category: string
}

/* W4 (Round 120): the menu is trimmed to what a visitor needs to decide, try and check.
   Legacy pages (the old solution pages, Delentia Platform / DelentiaAI / Signed AI, the 7 Genome
   system, the 10-layer diagram, the leaderboard...) are still served at their addresses and in the
   sitemap; they are only no longer in the menu. The group ids stay the same so the menu components
   need no change: "products" = Product, "technology" = How it works, "solutions" = Security &
   evidence, "resources" = Docs, "company" = Company. */

const item = (id: string, href: string, en: string, th: string, descEn: string, descTh: string, badge?: string): NavLeafItem => ({
  id,
  href,
  label: { en, th },
  description: { en: descEn, th: descTh },
  ...(badge ? { badge } : {}),
})

const productItems: NavLeafItem[] = [
  item("runtime", "/products", "Delentia OS", "Delentia OS",
    "The self-hosted agent runtime: the model proposes, your rules and your signature decide.",
    "ระบบรัน AI agent บนเครื่องของคุณ: โมเดลเสนอ กฎและลายเซ็นของคุณเป็นผู้ตัดสิน"),
  item("downloads", "/downloads", "Download", "ดาวน์โหลด",
    "Windows installer and the Python package, with checksums.",
    "ตัวติดตั้ง Windows และแพ็กเกจ Python พร้อมค่า checksum"),
  item("pricing", "/pricing", "Pricing", "ราคา",
    "Free and open source today. No hosted service yet.",
    "ใช้ได้ฟรีและเป็นโอเพนซอร์สในวันนี้ ยังไม่มีบริการโฮสต์"),
  item("fdia-demo", "/demo/fdia", "Try the gate in your browser", "ลองด่านในเบราว์เซอร์",
    "A browser simulation of the FDIA gate. Nothing is installed.",
    "จำลองด่าน FDIA ในเบราว์เซอร์ ไม่ต้องติดตั้งอะไร"),
]

const howItWorksItems: NavLeafItem[] = [
  item("constitutional-ai", "/fdia", "FDIA: who decides", "FDIA: ใครเป็นผู้ตัดสิน",
    "F = (D^I) × A. When the person's permission A is 0, nothing happens.",
    "F = (D^I) × A ถ้าการอนุญาตของมนุษย์ (A) เป็น 0 จะไม่มีอะไรเกิดขึ้น"),
  item("rct-7", "/technology/rct-7", "RCT-7 thinking", "การคิดแบบ RCT-7",
    "How a request becomes a plan, and how the answer is checked against it.",
    "คำขอกลายเป็นแผนอย่างไร และคำตอบถูกตรวจกับคำขอเดิมอย่างไร"),
  item("jitna", "/technology/jitna", "JITNA signed packets", "แพ็กเก็ตลงนาม JITNA",
    "Signed requests and answers between the agent and its subagents.",
    "คำขอและคำตอบที่ลงนาม ระหว่าง agent กับ subagent"),
  item("algorithms", "/algorithms", "41 algorithms", "41 อัลกอริทึม",
    "The open algorithms the runtime ships with, and what each one does.",
    "อัลกอริทึมโอเพนซอร์สที่มากับระบบ และหน้าที่ของแต่ละตัว"),
  item("architecture", "/architecture", "Architecture", "สถาปัตยกรรม",
    "The governed cycle every episode passes through.",
    "วงจรควบคุมที่ทุกงานต้องผ่าน"),
  item("protocols", "/protocols", "Protocols", "โปรโตคอล",
    "The open protocol documents.",
    "เอกสารโปรโตคอลแบบเปิด"),
]

const evidenceItems: NavLeafItem[] = [
  item("both-directions", "/both-directions", "Both directions", "ทั้งสองทิศทาง",
    "One gate for requests from your agent and from outside: every way in, and the evidence.",
    "ประตูเดียวสำหรับคำขอจาก agent ของคุณและจากภายนอก: ทุกช่องทางเข้าและหลักฐาน"),
  item("benchmark", "/benchmark", "What is measured, what is not", "อะไรวัดแล้ว อะไรยังไม่ได้วัด",
    "Each measured result with its method and limits, and the list of what is not measured.",
    "ผลที่วัดแล้วพร้อมวิธีวัดและข้อจำกัด และรายการสิ่งที่ยังไม่ได้วัด"),
  item("methodology", "/methodology", "How claims are checked", "เราตรวจข้อความที่อ้างอย่างไร",
    "How public claims are reviewed, bounded and disclosed.",
    "วิธีตรวจ จำกัดขอบเขต และเปิดเผยข้อความที่อ้างต่อสาธารณะ"),
  item("corrections", "/corrections", "Corrections", "การแก้ไขข้อมูล",
    "Claims we withdrew or corrected, and why.",
    "ข้อความที่เราถอนหรือแก้ไข และเหตุผล"),
  item("benchmark-summary", "/benchmark-summary", "Public test checkpoint", "ผลเทสต์สาธารณะ",
    "The test run the public numbers come from.",
    "รอบการทดสอบที่ตัวเลขสาธารณะมาจาก"),
  item("thailand-enterprise-trust", "/thailand-enterprise-trust", "Thailand trust context", "บริบทความน่าเชื่อถือในไทย",
    "Notes for Thai organisations evaluating a self-hosted runtime.",
    "ข้อมูลสำหรับองค์กรไทยที่กำลังประเมินระบบที่รันบนเครื่องตัวเอง"),
]

const companyItems: NavLeafItem[] = [
  item("about", "/about", "About", "เกี่ยวกับ",
    "Who builds Delentia and why.",
    "ใครสร้าง Delentia และทำไม"),
  item("press", "/press", "Press", "สื่อมวลชน",
    "Press kit and facts you can quote.",
    "ชุดข้อมูลสำหรับสื่อ และข้อเท็จจริงที่อ้างอิงได้"),
  item("faq", "/faq", "FAQ", "คำถามที่พบบ่อย",
    "Short answers about installing, safety and limits.",
    "คำตอบสั้น ๆ เรื่องการติดตั้ง ความปลอดภัย และข้อจำกัด"),
  item("contact", "/contact", "Contact", "ติดต่อ",
    "Talk to the founder.",
    "คุยกับผู้ก่อตั้ง"),
]

const resourceItems = {
  docs: item("docs", "/docs", "Documentation", "เอกสาร",
    "Install, first run, rules, approvals and the audit log.",
    "การติดตั้ง การใช้งานครั้งแรก กฎ การอนุมัติ และบันทึกตรวจสอบ"),
  whitepaper: item("whitepaper", "/whitepaper", "Whitepaper", "Whitepaper",
    "The design in one document.",
    "แนวคิดการออกแบบในเอกสารเดียว"),
  changelog: item("changelog", "/changelog", "Changelog", "บันทึกการเปลี่ยนแปลง",
    "Every release on PyPI, with what changed.",
    "ทุกรุ่นที่ออกบน PyPI และสิ่งที่เปลี่ยน"),
  roadmap: item("roadmap", "/roadmap", "Roadmap", "แผนงาน",
    "What comes next, and what it waits on.",
    "สิ่งที่จะทำต่อ และสิ่งที่ต้องรอ"),
  blog: item("blog", "/blog", "Blog", "บทความ",
    "Notes and explainers. Older posts carry a correction notice where needed.",
    "บันทึกและบทความอธิบาย บทความเก่ามีหมายเหตุการแก้ไขเมื่อจำเป็น"),
  glossary: item("glossary", "/glossary", "Glossary", "อภิธานศัพท์",
    "The words the project uses, defined.",
    "คำที่โปรเจกต์ใช้ พร้อมความหมาย"),
  research: item("research", "/research", "Research archive", "คลังงานวิจัย",
    "Release notes, papers and evidence archives.",
    "บันทึกรุ่น เอกสาร และคลังหลักฐาน"),
  community: item("community", "/community", "Community", "ชุมชน",
    "How to report an install, ask a question or contribute.",
    "วิธีรายงานผลการติดตั้ง ถามคำถาม หรือร่วมพัฒนา"),
}

export const navigationGroups: NavGroup[] = [
  {
    id: "products",
    label: { en: "Product", th: "ผลิตภัณฑ์" },
    dropdownAlign: "left",
    desktopColumns: [
      {
        header: { en: "Product", th: "ผลิตภัณฑ์" },
        style: "primary",
        items: productItems,
        viewAll: { href: "/products", label: { en: "What Delentia OS is", th: "Delentia OS คืออะไร" } },
      },
    ],
    summary: {
      en: "A self-hosted AI agent runtime you can try in two minutes.",
      th: "ระบบรัน AI agent บนเครื่องคุณเอง ลองได้ใน 2 นาที",
    },
    feature: {
      href: "/products",
      eyebrow: { en: "Delentia AI agent runtime", th: "Delentia AI agent runtime" },
      title: { en: "Delentia OS", th: "Delentia OS" },
      description: {
        en: "The model proposes. Your rules and your signature decide.",
        th: "โมเดลเสนอ กฎและลายเซ็นของคุณเป็นผู้ตัดสิน",
      },
    },
    items: productItems,
  },
  {
    id: "technology",
    label: { en: "How it works", th: "ทำงานอย่างไร" },
    dropdownAlign: "left",
    desktopColumns: [
      {
        header: { en: "How it works", th: "ทำงานอย่างไร" },
        style: "primary",
        items: howItWorksItems,
        viewAll: { href: "/architecture", label: { en: "The governed cycle", th: "วงจรควบคุม" } },
      },
    ],
    summary: {
      en: "The gate, the plan, the signatures and the record.",
      th: "ด่าน แผน ลายเซ็น และบันทึก",
    },
    items: howItWorksItems,
  },
  {
    id: "solutions",
    label: { en: "Security", th: "ความปลอดภัย" },
    dropdownAlign: "left",
    desktopColumns: [
      {
        header: { en: "Security & evidence", th: "ความปลอดภัยและหลักฐาน" },
        style: "primary",
        items: evidenceItems,
      },
    ],
    summary: {
      en: "What has been measured, how, and what has not.",
      th: "อะไรวัดแล้ว วัดอย่างไร และอะไรยังไม่ได้วัด",
    },
    items: evidenceItems,
  },
  {
    id: "resources",
    label: { en: "Docs", th: "เอกสาร" },
    dropdownAlign: "left",
    desktopColumns: [
      {
        header: { en: "Start", th: "เริ่มต้น" },
        style: "secondary",
        items: [resourceItems.docs, resourceItems.whitepaper, resourceItems.glossary],
      },
      {
        header: { en: "Follow", th: "ติดตาม" },
        style: "secondary",
        items: [resourceItems.changelog, resourceItems.roadmap, resourceItems.blog, resourceItems.community],
      },
    ],
    summary: {
      en: "Install, use, and follow the project.",
      th: "ติดตั้ง ใช้งาน และติดตามโปรเจกต์",
    },
    items: [],
  },
  {
    id: "company",
    label: { en: "Company", th: "เกี่ยวกับเรา" },
    dropdownAlign: "right",
    desktopColumns: [
      {
        header: { en: "Company", th: "เกี่ยวกับเรา" },
        style: "primary",
        items: companyItems,
      },
    ],
    summary: {
      en: "An independent research project by one founder.",
      th: "โปรเจกต์วิจัยอิสระ โดยผู้ก่อตั้งหนึ่งคน",
    },
    items: companyItems,
  },
]

export const resourceTracks: ResourceTrack[] = [
  {
    id: "learn",
    label: { en: "Start", th: "เริ่มต้น" },
    summary: { en: "Install and first run.", th: "ติดตั้งและใช้งานครั้งแรก" },
    overview: {
      en: "Start here: the documentation, the design document and the words it uses.",
      th: "เริ่มที่นี่: เอกสารการใช้งาน เอกสารการออกแบบ และคำศัพท์",
    },
    items: [resourceItems.docs, resourceItems.whitepaper, resourceItems.glossary],
  },
  {
    id: "track",
    label: { en: "Follow", th: "ติดตาม" },
    summary: { en: "Releases, plans and notes.", th: "รุ่นที่ออก แผนงาน และบทความ" },
    overview: {
      en: "What changed, what comes next, and how to take part.",
      th: "อะไรเปลี่ยน อะไรจะทำต่อ และวิธีมีส่วนร่วม",
    },
    items: [resourceItems.changelog, resourceItems.roadmap, resourceItems.blog, resourceItems.community],
  },
]

export const primaryNavOrder = navigationGroups.map((group) => group.id)

export function localizeCopy(copy: LocalizedCopy, locale: Locale): string {
  return copy[locale]
}

export function findActiveResourceTrack(pathname: string): ResourceTrack["id"] {
  const normalizedPath = pathname.replace(/^\/(en|th)/, "") || "/"
  const match = resourceTracks.find((track) =>
    track.items.some((item) => normalizedPath === item.href || (item.href !== "/" && normalizedPath.startsWith(item.href)))
  )

  return match?.id ?? "learn"
}

export function buildSearchIndex(locale: Locale): SearchIndexEntry[] {
  const entries = new Map<string, SearchIndexEntry>()

  for (const group of navigationGroups) {
    if (group.feature) {
      entries.set(group.feature.href, {
        title: localizeCopy(group.feature.title, locale),
        description: localizeCopy(group.feature.description, locale),
        href: group.feature.href,
        category: localizeCopy(group.label, locale),
      })
    }

    for (const item of group.items) {
      entries.set(item.href, {
        title: localizeCopy(item.label, locale),
        description: localizeCopy(item.description, locale),
        href: item.href,
        category: localizeCopy(group.label, locale),
      })
    }
  }

  for (const track of resourceTracks) {
    for (const item of track.items) {
      entries.set(item.href, {
        title: localizeCopy(item.label, locale),
        description: localizeCopy(item.description, locale),
        href: item.href,
        category: localizeCopy(track.label, locale),
      })
    }
  }

  return Array.from(entries.values())
}