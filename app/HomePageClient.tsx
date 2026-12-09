"use client"

import dynamic from "next/dynamic"
import type { ReactNode } from "react"
import { MainPageOrchestrator } from "@/components/main-page/main-page-orchestrator"
import { DeferredSection } from "@/components/performance/deferred-section"

import { SignatureThread } from "@/components/home/signature-thread"
import { ReceiptSection } from "@/components/home/receipt-section"
import {
  DeskShotSection,
  HowItWorksSection,
  RulesSection,
  WaysSection,
  ReadFurtherSection,
  FinalSection,
} from "@/components/home/home-sections"
import { PartsSection, EquationSection } from "@/components/home/parts-and-equation"
import "@/components/site/site.css"
import "@/components/home/home.css"

const Footer = dynamic(() => import("@/components/footer").then((module) => module.Footer), {
  loading: () => <div className="min-h-130 border-t border-border/60 bg-[#f6f7f3]/50 dark:bg-card/35" />,
})

type HomePageClientProps = {
  locale: "en" | "th"
  navSlot?: ReactNode
  heroSlot?: ReactNode
}

export default function HomePage({ locale, navSlot, heroSlot }: HomePageClientProps) {
  return (
    <MainPageOrchestrator>
      {/* Header and footer sit beside <main>, not inside it (axe: landmark-banner-is-top-level). */}
      <div className="relative min-h-screen overflow-hidden bg-(--rct-bg-primary) transition-colors duration-300">
        {navSlot}
        <div className="homepage-global-backdrop" aria-hidden="true">
          <div className="homepage-global-backdrop__mesh" />
          <div className="homepage-global-backdrop__orb homepage-global-backdrop__orb--amber" />
          <div className="homepage-global-backdrop__orb homepage-global-backdrop__orb--sage" />
          <div className="homepage-global-backdrop__orb homepage-global-backdrop__orb--terra" />
        </div>
        {/* Round 120I: one signature from the hero to the last Download button. The thread is drawn
            over .sg-page; each section it passes carries data-node="l" or "r". */}
        <main id="main-content" className="sg-page">
          <SignatureThread />
          {heroSlot}
          <DeskShotSection locale={locale} />
          <HowItWorksSection locale={locale} />
          <RulesSection locale={locale} />
          <ReceiptSection locale={locale} />

          <PartsSection locale={locale} />
          <EquationSection locale={locale} />

          <WaysSection locale={locale} />
          <ReadFurtherSection locale={locale} />
          <FinalSection locale={locale} />
        </main>
        <DeferredSection minHeightClassName="min-h-[520px]" idleTimeoutMs={2600}>
          <Footer locale={locale} />
        </DeferredSection>
      </div>
    </MainPageOrchestrator>
  )
}
