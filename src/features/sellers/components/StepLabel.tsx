import type { CSSProperties } from "react"

interface StepLabelProps {
  number: number
  label: string
  style?: CSSProperties
}

/** A numbered step of the hero scene: gold number on a brand-blue pill. */
export function StepLabel({ number, label, style }: StepLabelProps) {
  return (
    <p
      style={style}
      className="absolute inline-flex h-[42px] items-center gap-2 rounded-full border-2 border-ink bg-brand-primary pr-4 pl-1.5 text-body-sm font-semibold whitespace-nowrap text-white shadow-ink"
    >
      <span className="grid size-[26px] place-items-center rounded-full bg-reward text-label-sm font-bold text-ink">
        {number}
      </span>
      {label}
    </p>
  )
}
