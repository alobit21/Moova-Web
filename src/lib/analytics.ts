const MEASUREMENT_ID: string | undefined = import.meta.env.VITE_GA_MEASUREMENT_ID
const PRODUCTION_HOSTS = ["moovaafrika.com", "www.moovaafrika.com"]

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/**
 * Turns Google Analytics on or off, following the visitor's cookie choice. Its script loads only once
 * they agree; turning it off stops the measuring at once and removes the cookies it left.
 */
export function setAnalyticsAllowed(allowed: boolean) {
  if (!MEASUREMENT_ID || !PRODUCTION_HOSTS.includes(window.location.hostname)) return

  // Google's own off switch, read by its script before it sends anything
  Object.assign(window, { [`ga-disable-${MEASUREMENT_ID}`]: !allowed })
  if (allowed) loadAnalytics(MEASUREMENT_ID)
  else removeAnalyticsCookies()
}

function loadAnalytics(measurementId: string) {
  if (window.dataLayer) return

  const dataLayer: unknown[] = []
  window.dataLayer = dataLayer
  // Google's script reads each command as an `arguments` object, not as an array
  function gtag(..._command: unknown[]) {
    // oxlint-disable-next-line prefer-rest-params
    dataLayer.push(arguments)
  }
  gtag("js", new Date())
  gtag("config", measurementId)

  const script = document.createElement("script")
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)
}

function removeAnalyticsCookies() {
  const names = document.cookie.split("; ").map((cookie) => cookie.split("=")[0])
  for (const name of names.filter((name) => name === "_ga" || name.startsWith("_ga_"))) {
    // Google sets them on the whole domain, so they are removed from there
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.moovaafrika.com`
  }
}
