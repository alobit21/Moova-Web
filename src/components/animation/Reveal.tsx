import { useLayoutEffect, useState, type CSSProperties, type ElementType, type ReactNode } from "react"
import { useInView } from "@/hooks/useInView"

/** Share of the viewport height counted as the first screen. */
const FIRST_SCREEN = 1.05

interface RevealProps {
  children: ReactNode
  /** up: rises into place. hero: drops in from above and springs to size (first screen only). */
  variant?: "up" | "hero"
  delay?: number
  as?: ElementType
  className?: string
  style?: CSSProperties
}

/**
 * Plays its entrance once. The motion itself lives in index.css ([data-reveal]).
 * "hero" items on the first screen play on load; anything lower rises in ("up") when it scrolls into view.
 */
export function Reveal({ children, variant = "up", delay = 0, as: Tag = "div", className, style }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
  const [motion, setMotion] = useState(variant)
  const [playOnLoad, setPlayOnLoad] = useState(false)

  useLayoutEffect(() => {
    const element = ref.current
    if (variant !== "hero" || !element) return

    if (element.getBoundingClientRect().top >= window.innerHeight * FIRST_SCREEN) {
      setMotion("up")
      return
    }
    // Not left to the observer: its hidden state sits above its place, where the page clips it away.
    // Two frames, so the hidden state is painted before the entrance starts.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setPlayOnLoad(true))
    })
    return () => cancelAnimationFrame(frame)
  }, [ref, variant])

  return (
    <Tag
      ref={ref}
      data-reveal={motion}
      data-shown={inView || playOnLoad || undefined}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  )
}
