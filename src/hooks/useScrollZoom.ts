import { useEffect, useRef } from "react"

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

interface ScrollZoomOptions {
  /** Moves the element up by this share of the page scroll (the hero's parallax) instead of the zoom's slide. */
  parallax?: number
}

/**
 * Scroll zoom from the reference site: the element grows from 84% to full size, and slides up 40px,
 * as it comes into view. Uses the `scale` and `translate` properties, so transforms and animations on
 * the element keep working.
 */
export function useScrollZoom<T extends HTMLElement>({ parallax }: ScrollZoomOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const viewport = window.innerHeight
      const rect = element.getBoundingClientRect()
      if (rect.bottom < -200 || rect.top > viewport + 200) return

      const progress = easeOut(clamp((viewport - rect.top) / (viewport * 0.85)))
      element.style.scale = (0.84 + 0.16 * progress).toFixed(4)
      element.style.translate = parallax
        ? `0 ${(-window.scrollY * parallax).toFixed(1)}px`
        : `0 ${((1 - progress) * 40).toFixed(1)}px`
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [parallax])

  return ref
}
