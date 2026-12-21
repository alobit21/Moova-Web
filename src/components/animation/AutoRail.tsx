import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/** One full pass of the row takes this long by default (the reference's feature-card rail). */
const LOOP_MS = 65_000
/** After a drag or a sideways wheel the rail waits this long before it moves on by itself. */
const RESUME_AFTER_INPUT_MS = 1500
/** After the pointer leaves the rail. */
const RESUME_AFTER_LEAVE_MS = 600
/** Longest frame step counted, so a background tab doesn't jump the row on return. */
const MAX_FRAME_MS = 64

interface AutoRailProps {
  children: ReactNode
  /** The gap between the items, also kept between the two copies of the row. */
  gap: number
  className?: string
  /** Space before the first item: px, or any CSS length (e.g. to line up with a centred column). */
  paddingLeft?: number | string
  /** How long one full pass of the row takes, in ms (Home's marquees take 30s). */
  loopMs?: number
}

/**
 * A row that scrolls itself from right to left in a loop (the reference's feature-card rail). Hover
 * holds it, and it can be dragged or scrolled sideways by hand; it carries on by itself shortly after.
 * The row is drawn twice so the loop never shows a gap. With reduced motion it only moves by hand.
 */
export function AutoRail({ children, gap, className, paddingLeft = 0, loopMs = LOOP_MS }: AutoRailProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const rail = railRef.current
    const track = trackRef.current
    if (!rail || !track) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let offset = 0
    let holdUntil = 0
    let drag: { pointerX: number; offset: number } | null = null
    let visible = false
    let last = performance.now()
    let frame = 0

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const step = Math.min(MAX_FRAME_MS, now - last)
      last = now
      // One copy of the row and its trailing gap: moving by this much looks the same
      const loop = track.scrollWidth / 2
      if (!visible || !loop) return

      if (!drag && now > holdUntil && !reducedMotion) offset -= step * (loop / loopMs)
      if (offset <= -loop) offset += loop
      if (offset > 0) offset -= loop
      track.style.transform = `translate3d(${offset}px, 0, 0)`
    }

    const onPointerDown = (event: PointerEvent) => {
      drag = { pointerX: event.clientX, offset }
      rail.setPointerCapture(event.pointerId)
      rail.dataset.dragging = ""
    }
    const onPointerMove = (event: PointerEvent) => {
      if (drag) offset = drag.offset + event.clientX - drag.pointerX
    }
    const onPointerUp = () => {
      drag = null
      delete rail.dataset.dragging
      holdUntil = performance.now() + RESUME_AFTER_INPUT_MS
    }
    const onEnter = () => {
      holdUntil = Infinity
    }
    const onLeave = () => {
      holdUntil = performance.now() + RESUME_AFTER_LEAVE_MS
    }
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      offset -= event.deltaX
      holdUntil = performance.now() + RESUME_AFTER_INPUT_MS
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(rail)
    rail.addEventListener("pointerdown", onPointerDown)
    rail.addEventListener("pointermove", onPointerMove)
    rail.addEventListener("pointerup", onPointerUp)
    rail.addEventListener("pointercancel", onPointerUp)
    rail.addEventListener("mouseenter", onEnter)
    rail.addEventListener("mouseleave", onLeave)
    rail.addEventListener("wheel", onWheel, { passive: false })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      rail.removeEventListener("pointerdown", onPointerDown)
      rail.removeEventListener("pointermove", onPointerMove)
      rail.removeEventListener("pointerup", onPointerUp)
      rail.removeEventListener("pointercancel", onPointerUp)
      rail.removeEventListener("mouseenter", onEnter)
      rail.removeEventListener("mouseleave", onLeave)
      rail.removeEventListener("wheel", onWheel)
    }
  }, [loopMs])

  return (
    <div
      ref={railRef}
      // The padding sits outside the moving row, so the row slides through it to the edge
      style={{ paddingLeft }}
      className={cn("cursor-grab touch-pan-y overflow-hidden select-none data-dragging:cursor-grabbing", className)}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {/* Each copy ends with the gap, so the second starts exactly one gap after the first */}
        <div className="flex" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        <div className="flex" style={{ gap, paddingRight: gap }} aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  )
}
