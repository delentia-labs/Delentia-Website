"use client"

import { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import type { ReactNode } from "react"
import { MainPageOrchestrator } from "@/components/main-page/main-page-orchestrator"
import { MainPageSection } from "@/components/main-page/main-page-section"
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
import "@/components/home/home.css"

const WaitlistModal = dynamic(() => import("@/components/sections/waitlist-modal").then((mod) => mod.WaitlistModal), {
  ssr: false,
})

const CorePillarsSection = dynamic(() => import("@/components/sections/core-pillars-section"), {
  loading: () => <div className="min-h-180 animate-pulse rounded-[28px] border border-border/60 bg-white/55 dark:bg-card/45" />,
})
const FDIASection = dynamic(() => import("@/components/sections/fdia-section"), {
  loading: () => <div className="min-h-210 animate-pulse rounded-[28px] border border-border/60 bg-white/55 dark:bg-card/45" />,
})
const Footer = dynamic(() => import("@/components/footer").then((module) => module.Footer), {
  loading: () => <div className="min-h-130 border-t border-border/60 bg-[#f6f7f3]/50 dark:bg-card/35" />,
})

type HomePageClientProps = {
  locale: "en" | "th"
  navSlot?: ReactNode
  heroSlot?: ReactNode
}

export default function HomePage({ locale, navSlot, heroSlot }: HomePageClientProps) {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search)
        if (params.get("waitlist") === "true" || params.get("waitlist") === "1") {
          setIsWaitlistOpen(true)
        }
      }
    }, 0)

    const handleOpenWaitlist = () => {
      setIsWaitlistOpen(true)
    }

    window.addEventListener("open-waitlist", handleOpenWaitlist)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("open-waitlist", handleOpenWaitlist)
    }
  }, [])

  return (
    <MainPageOrchestrator>
      <main id="main-content" className="relative min-h-screen overflow-hidden bg-(--rct-bg-primary) transition-colors duration-300">
        {navSlot}
        <div className="homepage-global-backdrop" aria-hidden="true">
          <div className="homepage-global-backdrop__mesh" />
          <div className="homepage-global-backdrop__orb homepage-global-backdrop__orb--amber" />
          <div className="homepage-global-backdrop__orb homepage-global-backdrop__orb--sage" />
          <div className="homepage-global-backdrop__orb homepage-global-backdrop__orb--terra" />
        </div>
        {/* Round 120I: one signature from the hero to the last Download button. The thread is drawn
            over .sg-page; each section it passes carries data-node="l" or "r". */}
        <div className="sg-page">
          <SignatureThread />
          {heroSlot}
          <DeskShotSection locale={locale} />
          <HowItWorksSection locale={locale} />
          <RulesSection locale={locale} />
          <ReceiptSection locale={locale} />

          <div data-node="r" className="relative z-2">
            <MainPageSection sectionId="core-pillars" tone="raised" continuityMode="dense">
              <DeferredSection minHeightClassName="min-h-[720px]">
                <CorePillarsSection locale={locale} />
              </DeferredSection>
            </MainPageSection>
          </div>

          <div data-node="l" className="relative z-2">
            <MainPageSection sectionId="fdia" tone="raised" continuityMode="dense">
              <DeferredSection minHeightClassName="min-h-[820px]">
                <FDIASection />
              </DeferredSection>
            </MainPageSection>
          </div>

          <WaysSection locale={locale} />
          <ReadFurtherSection locale={locale} />
          <FinalSection locale={locale} />
        </div>
        <DeferredSection minHeightClassName="min-h-[520px]" idleTimeoutMs={2600}>
          <Footer locale={locale} />
        </DeferredSection>
        <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} locale={locale} />
      </main>
    </MainPageOrchestrator>
  )
}
