import { useCallback, useSyncExternalStore } from "react"

/** From here up a page has its desktop layout (Tailwind's md). */
export const WIDE_SCREEN = "(min-width: 48rem)"
/** From here up there is room for the wide desktop scenes (Tailwind's lg). */
export const DESKTOP_SCREEN = "(min-width: 64rem)"

/** Whether a CSS media query matches, kept up to date. For layouts that CSS alone can't switch. */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", onChange)
      return () => media.removeEventListener("change", onChange)
    },
    [query]
  )
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}
