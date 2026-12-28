import { useEffect, useRef, useState } from "react"

/**
 * The reference's auto-advancing cards: each state stays for its own time while a bar fills, then the
 * next comes in, back to the first after the last. Hovering the card holds the time where it is, and
 * `setIndex` jumps to a state (its time starts over). With reduced motion it stays on the state shown.
 *
 * Fill: the bar that fills over the current state's time.
 * Paused: holds the time from outside, e.g. while the card is off the screen.
 */
export function useAutoAdvance(durationsMs: readonly number[], { paused = false }: { paused?: boolean } = {}) {
  const [index, setIndex] = useState(0)
  const fillRef = useRef<HTMLSpanElement>(null)
  const heldRef = useRef(false)
  const pausedRef = useRef(paused)

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const duration = durationsMs[index]
    let elapsed = 0
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const delta = now - last
      last = now
      if (!heldRef.current && !pausedRef.current) elapsed += delta

      const progress = Math.min(1, elapsed / duration)
      if (fillRef.current) fillRef.current.style.width = `${progress * 100}%`
      if (progress < 1) frame = requestAnimationFrame(tick)
      else setIndex((index + 1) % durationsMs.length)
    })
    return () => cancelAnimationFrame(frame)
  }, [index, durationsMs])

  const hold = {
    onMouseEnter: () => (heldRef.current = true),
    onMouseLeave: () => (heldRef.current = false),
  }

  return { index, setIndex, fillRef, hold }
}
