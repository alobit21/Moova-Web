import { MessageSquare, Phone, Star, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import { cn } from "@/lib/utils"

interface FeatureChip {
  icon: LucideIcon
  label: string
}

const FEATURE_CHIPS: FeatureChip[] = [
  { icon: MessageSquare, label: "Live updates on orders" },
  { icon: Star, label: "Highly rated riders" },
  { icon: Phone, label: "24/7 support for customers & sellers" },
  { icon: LoaderIcon, label: "Quick & easy onboarding" },
]

/** The section the chips sit on: cream under the Home hero, ink under the audience heroes. */
const TONES = { cream: "bg-cream", ink: "bg-ink" } as const

/** The row of what-you-get chips under a hero. */
export function FeatureChips({ tone = "cream" }: { tone?: keyof typeof TONES }) {
  return (
    <section aria-label="What you get with Moova" className={cn("px-5 py-5", TONES[tone])}>
      <ul className="mx-auto flex max-w-page flex-wrap justify-center gap-3">
        {FEATURE_CHIPS.map(({ icon: Icon, label }, index) => (
          <Reveal as="li" key={label} delay={revealDelay(index)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-white px-4 py-2 text-label font-semibold text-ink motion-press">
              <span className="grid size-7 place-items-center rounded-full bg-surface-merchant-strong">
                <Icon className="size-4" aria-hidden />
              </span>
              {label}
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
