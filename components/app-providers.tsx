"use client"

import dynamic from "next/dynamic"
import { LazyMotion, domAnimation } from "framer-motion"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider, useLanguage, type Language } from "@/components/language-provider"
import { useEffect, useState, type ReactNode, Component, type ErrorInfo } from "react"

const FollowDialog = dynamic(
  () => import("@/components/sections/follow-dialog").then((module) => module.FollowDialog),
  { ssr: false, loading: () => null },
)

const FloatingAI = dynamic(
  () => import("@/components/floating-ai").then((module) => module.FloatingAI),
  { ssr: false, loading: () => null },
)

/* ------------------------------------------------------------------ */
/* G10: Error Boundary for FloatingAI widget                           */
/* ------------------------------------------------------------------ */

interface FloatingAIBoundaryState { hasError: boolean }

class FloatingAIErrorBoundary extends Component<{ children: ReactNode }, FloatingAIBoundaryState> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(_: Error): FloatingAIBoundaryState {
    return { hasError: true }
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.error("[FloatingAI] Crashed:", error, info)
    }
  }
  render() {
    if (this.state.hasError) return null // silently hide widget on crash
    return this.props.children
  }
}

type IdleHandle = number

type IdleCallbackWindow = Window & {
  requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => IdleHandle
  cancelIdleCallback?: (handle: IdleHandle) => void
}

function DeferredFloatingAI() {
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (shouldRender) return

    let timeoutId: ReturnType<typeof setTimeout> | null = null
    let idleId: IdleHandle | null = null
    const idleWindow = window as IdleCallbackWindow

    const activate = () => {
      setShouldRender(true)
      if (timeoutId !== null) {
        clearTimeout(timeoutId)
      }
      if (idleId !== null && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleId)
      }
      window.removeEventListener("pointerdown", activate)
      window.removeEventListener("keydown", activate)
      window.removeEventListener("touchstart", activate)
    }

    window.addEventListener("pointerdown", activate, { once: true, passive: true })
    window.addEventListener("keydown", activate, { once: true })
    window.addEventListener("touchstart", activate, { once: true, passive: true })

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(activate, { timeout: 1800 })
    } else {
      timeoutId = setTimeout(activate, 1200)
    }

    return () => {
      if (timeoutId !== null) {
        clearTimeout(timeoutId)
      }
      if (idleId !== null && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleId)
      }
      window.removeEventListener("pointerdown", activate)
      window.removeEventListener("keydown", activate)
      window.removeEventListener("touchstart", activate)
    }
  }, [shouldRender])

  return shouldRender ? <FloatingAI /> : null
}

// Round 120M (item 7, owner's decision 2026-12-09): the assistant button is hidden on every page
// because the assistant does not work for real yet. The widget code stays; set this to true to bring
// it back.
const SHOW_ASSISTANT = false

function FloatingAIWhenEnabled() {
  if (!SHOW_ASSISTANT) return null
  return (
    <FloatingAIErrorBoundary>
      <DeferredFloatingAI />
    </FloatingAIErrorBoundary>
  )
}

// Round 120M (item 2): one "Follow" dialog for the whole site. Every button that used to open the
// waitlist form sends the same "open-waitlist" event, and a link with ?follow=1 (or the old
// ?waitlist=1) opens it on load. The dialog collects nothing.
function FollowDialogHost() {
  const { language } = useLanguage()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const fromQuery = ["follow", "waitlist"].some((k) => q.get(k) === "1" || q.get(k) === "true")
    const timer = fromQuery ? setTimeout(() => setOpen(true), 0) : null
    const onOpen = () => setOpen(true)
    window.addEventListener("open-waitlist", onOpen)
    return () => {
      if (timer) clearTimeout(timer)
      window.removeEventListener("open-waitlist", onOpen)
    }
  }, [])
  if (!open) return null
  return <FollowDialog isOpen={open} onClose={() => setOpen(false)} locale={language === "th" ? "th" : "en"} />
}

interface AppProvidersProps {
  children: ReactNode
  initialLocale?: Language
}

export function AppProviders({ children, initialLocale = "en" }: AppProvidersProps) {
  return (
    // Round 120N: dark only (owner, 2026-12-09: the light palette was not balanced and doubled the checks).
    <ThemeProvider forcedTheme="dark" enableSystem={false}>
      <LanguageProvider initialLocale={initialLocale}>
        <LazyMotion features={domAnimation}>
          {children}
          <FloatingAIWhenEnabled />
          <FollowDialogHost />
          <LocaleTransitionOverlay />
        </LazyMotion>
      </LanguageProvider>
    </ThemeProvider>
  )
}

/**
 * Semi-transparent overlay shown while an in-flight locale-change RSC fetch
 * is pending. Prevents the user from seeing Thai content flash with the wrong
 * font during the ~200–500 ms between clicking the language toggle and the
 * new RSC payload committing.
 *
 * Uses isLocaleChanging from LanguageContext (driven by React useTransition).
 * Must be rendered INSIDE <LanguageProvider> to consume the context.
 */
function LocaleTransitionOverlay() {
  const { isLocaleChanging } = useLanguage()
  if (!isLocaleChanging) return null
  return (
    <div
      className="pointer-events-none fixed inset-0 z-9998 bg-background/90 backdrop-blur-sm"
      style={{ animation: "rct-page-enter 180ms cubic-bezier(0.22, 1, 0.36, 1) both" }}
      aria-hidden="true"
    />
  )
}
