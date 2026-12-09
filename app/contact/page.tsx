import type { Metadata } from "next"
import { createBilingualMetadata } from "@/lib/seo-bilingual"
import { getRequestLocale } from "@/lib/request-locale"
import { getBreadcrumbSchema } from "@/lib/schema"
import { SITE_URL } from "@/lib/site-config"
import { GENERAL_CONTACT_EMAIL } from "@/lib/contact"
import ContactPageClient from "./contact-page-client"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()

  return createBilingualMetadata(
    locale,
    "Contact Delentia Labs",
    "ติดต่อ Delentia Labs",
    "Write to the founder of Delentia Labs, ask a question in GitHub Discussions, or report a security issue privately.",
    "เขียนถึงผู้ก่อตั้ง Delentia Labs ถามคำถามใน GitHub Discussions หรือรายงานปัญหาความปลอดภัยแบบส่วนตัว",
    "/contact",
    ["contact Delentia Labs", "Delentia OS questions"]
  )
}

export default async function ContactPage() {
  const locale = await getRequestLocale()
  const localePrefix = locale === "th" ? "/th" : "/en"

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Delentia Labs",
    "url": `${SITE_URL}${localePrefix}/contact`,
    "description": "Write to the founder of Delentia Labs, ask in GitHub Discussions, or report a security issue privately.",
    "mainEntity": {
      "@type": "Organization",
      "name": "Delentia Labs",
      "email": GENERAL_CONTACT_EMAIL,
      "url": SITE_URL
    }
  }

  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: `${SITE_URL}${localePrefix}` },
    { name: "Contact", url: `${SITE_URL}${localePrefix}/contact` },
  ])

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ContactPageClient />
    </>
  )
}

