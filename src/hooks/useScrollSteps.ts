import { useCallback, useEffect, useRef, useState } from "react"

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/** Scroll given to each step while the section is pinned, as a share of the screen height. */
const SCROLL_PER_STEP = 0.6

/**
 * The reference's pinned step scenes. The section sticks to the screen while the page scrolls on by
 * `SCROLL_PER_STEP` screens per step, and that scroll walks through the steps one by one: back up
 * walks back. The panel grows from 86% to full size as it comes in, and the bar under the current
 * step fills with the scroll through it.
 *
 * Wrapper: the tall element the section sticks in. Section: the sticky element. Panel: what grows.
 * Fill: the bar under the current step.
 */
export function useScrollSteps(count: number) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const [step, setStep] = useState(0)
  /** Where the section pins and how much scroll the steps take, set on layout. */
  const layout = useRef({ top: 0, extra: 0 })

  useEffect(() => {
    const wrapper = wrapperRef.current
    const section = sectionRef.current
    if (!wrapper || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    const measure = () => {
      const viewport = window.innerHeight
      const height = section.offsetHeight
      const extra = Math.round(count * viewport * SCROLL_PER_STEP)
      // A section taller than the screen pins once its bottom reaches the screen's bottom
      const top = Math.min(0, viewport - height)
      layout.current = { top, extra }
      wrapper.style.height = `${height + extra}px`
      section.style.top = `${top}px`
    }
    const update = () => {
      frame = 0
      const { top, extra } = layout.current
      const scrolled = top - wrapper.getBoundingClientRect().top
      const progress = clamp(scrolled / extra) * count
      const current = Math.min(count - 1, Math.floor(progress))
      setStep(current)
      if (fillRef.current) fillRef.current.style.width = `${clamp(progress - current) * 100}%`
      if (panelRef.current) {
        const grow = easeOut(clamp(1 + scrolled / (window.innerHeight * 0.7)))
        panelRef.current.style.scale = (0.86 + 0.14 * grow).toFixed(4)
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const relayout = () => {
      measure()
      schedule()
    }

    relayout()
    // The section's own size changes too (fonts and images arriving)
    const observer = new ResizeObserver(relayout)
    observer.observe(section)
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", relayout)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", relayout)
      wrapper.style.height = ""
      section.style.top = ""
    }
  }, [count])

  /** Scrolls to the middle of a step's stretch; without the pinning (reduced motion) it just shows it. */
  const goTo = useCallback(
    (index: number) => {
      const wrapper = wrapperRef.current
      const { top, extra } = layout.current
      if (!wrapper || !extra) {
        setStep(index)
        return
      }
      const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: wrapperTop - top + (extra * (index + 0.5)) / count, behavior: "smooth" })
    },
    [count]
  )

  return { wrapperRef, sectionRef, panelRef, fillRef, step, goTo }
}
