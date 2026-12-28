import { useEffect, useRef } from "react"

/**
 * Sets --depth on the element to how much of it has scrolled past the top of the screen (0 to 1), so
 * what stands on it can move at different speeds. Left alone with reduced motion.
 */
export function useScrollDepth<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = element.getBoundingClientRect()
      const depth = Math.min(1, Math.max(0, -top / height))
      element.style.setProperty("--depth", depth.toFixed(4))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
    }
  }, [])

  return ref
}
