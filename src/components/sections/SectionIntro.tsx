import type { ReactNode } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { useTextFill } from "@/hooks/useTextFill"
import { cn } from "@/lib/utils"

/** light: on white and cream sections. dark: on the ink and brand-blue sections. blue: dark with a white eyebrow (Home). */
const TONES = {
  light: { eyebrow: "text-brand-primary", title: "text-ink", description: "text-ink-soft" },
  dark: { eyebrow: "text-reward", title: "text-white", description: "text-white" },
  blue: { eyebrow: "text-white", title: "text-white", description: "text-white" },
} as const

/** md: the site's 44px headings. lg: the Heading/H2 token, for a section that leads a page. */
const SIZES = {
  lg: { title: "text-mobile-h2 md:text-heading-h2 md:leading-[1.04]", description: "text-body-lg" },
  md: { title: "text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.1] md:tracking-[-0.03em]", description: "text-body md:text-[18px]" },
} as const

interface SectionIntroProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  tone?: keyof typeof TONES
  align?: "left" | "center"
  size?: keyof typeof SIZES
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
  size = "md",
  className,
  titleClassName,
}: SectionIntroProps) {
  const fillRef = useTextFill<HTMLDivElement>()
  const colors = TONES[tone]
  const sizes = SIZES[size]

  return (
    <Reveal className={className}>
      <div ref={fillRef} className={cn("text-fill", align === "center" && "text-center")}>
        <p className={cn("text-eyebrow font-bold uppercase", colors.eyebrow)}>{eyebrow}</p>
        <h2 className={cn("mt-[13px] font-bold", sizes.title, colors.title, titleClassName)}>{title}</h2>
        {description && <p className={cn("mt-3", sizes.description, colors.description)}>{description}</p>}
      </div>
    </Reveal>
  )
}
