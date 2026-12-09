import { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getFAQSchema, getBreadcrumbSchema } from "@/lib/schema"
import { getRequestLocale } from "@/lib/request-locale"
import { SITE_URL } from "@/lib/site-config"
import ArchitectureClient from "./ArchitectureClient"

// Round 120M (item 3): the earlier answers described a "10-layer" production stack, on-premise enterprise
// clients and PDPA isolation that do not exist. These answers say what is built.
const faqItems = [
  {
    question: "What is Delentia OS made of?",
    answer:
      "One agent loop. Every episode passes eight steps: Guard, Think, Route, Act, Compress, Verify, Record and Learn. The language model proposes actions; your rules and your signature decide which ones run, and every step is written to a hash-chained, signed audit log.",
  },
  {
    question: "Can the audit log be changed without anyone noticing?",
    answer:
      "An edited or removed row is detected when the chain is checked. Someone who controls the machine could rewrite the whole log, which is why its head can be held by a separate notary process and an outside witness.",
  },
  {
    question: "Where does it run?",
    answer:
      "On your own computer, with a local model or your own provider key. There is no hosted service and no public host yet.",
  },
  {
    question: "How does the optional jury work?",
    answer:
      "Several models you name each vote agree, disagree or abstain independently, and the verdict is signed. It has been tested with scripted voters only; it has not been shown to reduce hallucination.",
  },
]

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  return createBilingualMetadata(
    locale,
    "How Delentia OS is put together",
    "Delentia OS ประกอบขึ้นอย่างไร",
    "One agent loop, eight steps in every episode: Guard, Think, Route, Act, Compress, Verify, Record, Learn. What each step does, how far it is built, and what is not built yet.",
    "ลูป agent หนึ่งลูป แปดขั้นในทุกรอบ: Guard, Think, Route, Act, Compress, Verify, Record, Learn แต่ละขั้นทำอะไร สร้างไปถึงไหน และอะไรยังไม่ได้สร้าง",
    "/architecture",
    ["agent runtime", "governed agent loop", "audit log", "human approval", "FDIA"]
  )
}

export default async function ArchitecturePage() {
  const locale = await getRequestLocale()
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: `${SITE_URL}/${locale}` },
    { name: "Architecture", url: `${SITE_URL}/${locale}/architecture` },
  ])
  const faqSchema = getFAQSchema(faqItems)

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ArchitectureClient />
    </>
  )
}

