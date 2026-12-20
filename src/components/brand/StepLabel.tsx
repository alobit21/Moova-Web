import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

/** The two looks of a hero step: brand-blue with a gold number (Sellers), gold with a blue number (Customers). */
const TONES = {
  brand: { pill: "bg-brand-primary text-white", number: "bg-reward text-ink" },
  reward: { pill: "bg-reward text-ink", number: "bg-brand-primary text-white" },
} as const

interface StepLabelProps {
  number: number
  label: string
  tone?: keyof typeof TONES
  style?: CSSProperties
}

/** A numbered step of a hero scene, placed on the scene's stage. */
export function StepLabel({ number, label, tone = "brand", style }: StepLabelProps) {
  const colors = TONES[tone]

  return (
    <p
      style={style}
      className={cn(
        "absolute inline-flex h-[42px] items-center gap-2 rounded-full border-2 border-ink pr-4 pl-1.5 text-body-sm font-semibold whitespace-nowrap shadow-ink",
        colors.pill
      )}
    >
      <span className={cn("grid size-[26px] place-items-center rounded-full text-label-sm font-bold", colors.number)}>
        {number}
      </span>
      {label}
    </p>
  )
}
