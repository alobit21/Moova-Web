import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

/** energy: live, orange. reward: the rider's time, yellow. plain: a place on the map. */
const TONES = {
  energy: "bg-energy text-white",
  reward: "bg-reward text-ink",
  plain: "bg-white text-ink",
} as const

interface StatusPillProps {
  children: string
  tone: keyof typeof TONES
  className?: string
  style?: CSSProperties
}

/** A small outlined pill with a dot: "Live parcel tracking", "Arriving in ~12 min", "Pickup · Kariakoo". */
export function StatusPill({ children, tone, className, style }: StatusPillProps) {
  return (
    <p
      style={style}
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full border-2 border-ink px-4 text-label-sm font-semibold whitespace-nowrap",
        TONES[tone],
        className
      )}
    >
      <span className={cn("size-2 rounded-full", tone === "energy" ? "bg-white" : "bg-trust")} aria-hidden />
      {children}
    </p>
  )
}
