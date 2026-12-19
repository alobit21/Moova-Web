import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { HERO_FEATURE_CHIPS } from "../data/hero"

export function FeatureChips() {
  return (
    <section aria-label="What you get with Moova" className="bg-cream px-5 py-5">
      <ul className="mx-auto flex max-w-page flex-wrap justify-center gap-3">
        {HERO_FEATURE_CHIPS.map(({ icon: Icon, label }, index) => (
          <Reveal as="li" key={label} delay={revealDelay(index)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-white py-1.5 pr-4 pl-1.5 text-[17px] font-semibold text-ink motion-press">
              <span className="grid size-[30px] place-items-center rounded-full bg-surface-merchant-strong">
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
