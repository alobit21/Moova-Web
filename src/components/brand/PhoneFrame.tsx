import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

/** The app screens are drawn 280px wide; the design frames them in a 12px ink bezel at that size. */
const SCREEN_WIDTH = 280
const BEZEL = 12
const SCREEN_RADIUS = 40

interface PhoneFrameProps {
  src: string
  alt: string
  /** Width of the screen in px. The bezel and corners scale with it. */
  width?: number
  className?: string
  style?: CSSProperties
}

/** An app screen in the design's ink phone bezel, casting the soft float shadow. */
export function PhoneFrame({ src, alt, width = SCREEN_WIDTH, className, style }: PhoneFrameProps) {
  const scale = width / SCREEN_WIDTH
  const bezel = BEZEL * scale
  const radius = SCREEN_RADIUS * scale

  return (
    <div
      className={cn("w-max bg-ink shadow-float", className)}
      style={{ ...style, padding: bezel, borderRadius: radius + bezel }}
    >
      <img src={src} alt={alt} draggable={false} className="block" style={{ width, borderRadius: radius }} />
    </div>
  )
}
