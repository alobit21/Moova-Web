import { useEffect, useRef, useState } from "react"
import { closeCookieSettings, useCookieConsent } from "@/lib/cookie-consent"
import { cn } from "@/lib/utils"
import { CookieBanner } from "./CookieBanner"
import { CookiePreferences } from "./CookiePreferences"

/** How long a first visit has the page to itself before the card slides in (as in the reference). */
const FIRST_VISIT_DELAY_MS = 900

const TITLE_ID = "cookie-card-title"

/**
 * The cookie card in the corner of the screen. It asks on the first visit, and comes back with the
 * preferences from More → Cookie settings.
 */
export function CookieCard() {
  const { choice, settingsOpen } = useCookieConsent()
  const [ready, setReady] = useState(false)
  // "Manage preferences" pressed on the first visit's banner
  const [managing, setManaging] = useState(false)
  const cardRef = useRef<HTMLElement>(null)

  const asking = choice === null && ready
  const open = asking || settingsOpen

  // While the card fades out it keeps showing what it showed when it was open
  const [showPreferences, setShowPreferences] = useState(false)
  const wantsPreferences = settingsOpen || managing
  if (open && showPreferences !== wantsPreferences) setShowPreferences(wantsPreferences)

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), FIRST_VISIT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  // Opened by the visitor: the keyboard continues inside the card. The first visit's banner never
  // takes the focus, so it can't interrupt someone typing a tracking number.
  useEffect(() => {
    if (settingsOpen || managing) cardRef.current?.focus({ preventScroll: true })
  }, [settingsOpen, managing])

  const goBack = () => {
    setManaging(false)
    closeCookieSettings()
  }

  return (
    <section
      ref={cardRef}
      role="dialog"
      aria-labelledby={TITLE_ID}
      tabIndex={-1}
      inert={!open}
      onKeyDown={(event) => event.key === "Escape" && goBack()}
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[20px] border-2 border-ink bg-white p-4 text-body-sm text-ink-soft shadow-ink outline-none",
        "transition-[opacity,translate] duration-[350ms,450ms] ease-[ease,cubic-bezier(0.2,0.9,0.3,1.2)] motion-reduce:transition-none",
        "sm:right-auto sm:bottom-6 sm:left-6 sm:w-[400px] sm:p-5",
        !open && "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      {showPreferences ? (
        // Drawn anew each time it opens, so its switches start from the saved choice
        <CookiePreferences key={String(open)} titleId={TITLE_ID} choice={choice} onBack={goBack} />
      ) : (
        <CookieBanner titleId={TITLE_ID} onManage={() => setManaging(true)} />
      )}
    </section>
  )
}
