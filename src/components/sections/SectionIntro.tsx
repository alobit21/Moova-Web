import type { ReactNode } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { useTextFill } from "@/hooks/useTextFill"
import { cn } from "@/lib/utils"

/** light: on white and cream sections. dark: on the ink and brand-blue sections. */
const TONES = {
  light: { eyebrow: "text-brand-primary", title: "text-ink", description: "text-ink-soft" },
  dark: { eyebrow: "text-reward", title: "text-white", description: "text-white" },
} as const

interface SectionIntroProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  tone?: keyof typeof TONES
  align?: "left" | "center"
  className?: string
  /** Overrides for the heading, e.g. its line height where a design sets it differently */
  titleClassName?: string
}

/**
 * A section's eyebrow, heading and lead line. It rises in once, then fills in from left to right as
 * it scrolls up the screen (the reference's text-fill headings).
 */
export function SectionIntro({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
  titleClassName,
}: SectionIntroProps) {
  const fillRef = useTextFill<HTMLDivElement>()
  const colors = TONES[tone]

  return (
    <Reveal className={className}>
      <div ref={fillRef} className={cn("text-fill", align === "center" && "text-center")}>
        <p className={cn("text-eyebrow font-bold uppercase", colors.eyebrow)}>{eyebrow}</p>
        <h2 className={cn("mt-[13px] text-mobile-h2 font-bold md:text-heading-h2 md:leading-[1.04]", colors.title, titleClassName)}>{title}</h2>
        {description && <p className={cn("mt-3 text-body-lg", colors.description)}>{description}</p>}
      </div>
    </Reveal>
  )
}
