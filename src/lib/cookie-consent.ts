import { useSyncExternalStore } from "react"
import { setAnalyticsAllowed } from "@/lib/analytics"

/** The cookies a visitor can refuse. Essential ones are always on. */
export interface CookieChoice {
  analytics: boolean
  marketing: boolean
}

interface CookieConsent {
  /** Null until the visitor has chosen */
  choice: CookieChoice | null
  /** Whether "Cookie settings" was opened from the menu */
  settingsOpen: boolean
}

const STORAGE_KEY = "moova-cookies"

let consent: CookieConsent = { choice: readChoice(), settingsOpen: false }
const listeners = new Set<() => void>()

function update(next: CookieConsent) {
  consent = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useCookieConsent() {
  return useSyncExternalStore(subscribe, () => consent)
}

/** Applies the choice made on an earlier visit. Without one, nothing optional runs. */
export function applyCookieChoice() {
  setAnalyticsAllowed(consent.choice?.analytics ?? false)
}

export function saveCookieChoice(choice: CookieChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ essential: true, ...choice, at: new Date().toISOString() }))
  } catch {
    // Storage is blocked: the choice still holds until the page is closed
  }
  update({ choice, settingsOpen: false })
  applyCookieChoice()
}

export function openCookieSettings() {
  update({ ...consent, settingsOpen: true })
}

export function closeCookieSettings() {
  update({ ...consent, settingsOpen: false })
}

function readChoice(): CookieChoice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null")
    return saved && { analytics: saved.analytics === true, marketing: saved.marketing === true }
  } catch {
    return null
  }
}
