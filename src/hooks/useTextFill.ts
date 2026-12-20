import { useEffect, useRef } from "react"

const clamp = (value: number) => Math.min(1, Math.max(0, value))

/**
 * Drives the `text-fill` utility (the reference's text-fill headings): the fill runs from -10% to
 * 110% while the block's top moves from 92% to 50% of the screen height. It follows the scroll both
 * ways, so scrolling back up empties it again. With reduced motion the block stays filled.
 */
export function useTextFill<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const viewport = window.innerHeight
      const progress = clamp((viewport * 0.92 - element.getBoundingClientRect().top) / (viewport * 0.42))
      element.style.setProperty("--fill", `${(progress * 120 - 10).toFixed(1)}%`)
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
  }, [])

  return ref
}
