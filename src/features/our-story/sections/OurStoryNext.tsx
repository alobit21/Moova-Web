import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { CityRoad } from "@/components/brand/CityRoad"
import { PillButton } from "@/components/brand/PillButton"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"

/** "We are still building.": the next chapter, over the city. */
export function OurStoryNext() {
  const titleRef = useScrollZoom<HTMLHeadingElement>()

  return (
    <section aria-labelledby="our-story-next" className="overflow-hidden bg-brand-primary pt-20 md:pt-[110px]">
      <div className="mx-auto flex max-w-page flex-col items-center px-5 text-center md:px-10">
        <Reveal>
          <p className="text-eyebrow font-bold text-surface-merchant-strong uppercase">The next chapter</p>
        </Reveal>
        <Reveal delay={revealDelay(1)}>
          <h2 id="our-story-next" ref={titleRef} className="mt-5 text-mobile-hero font-bold text-white md:text-display-h1 design:text-display-hero">
            We are still building.
          </h2>
        </Reveal>
        <Reveal delay={revealDelay(2)}>
          <p className="mt-5 max-w-[660px] text-body text-surface-merchant-strong md:text-body-lg">
            Every shop we work with, every delivery we manage, and every lesson we learn helps us build a better way for
            businesses to grow. This is only the beginning.
          </p>
        </Reveal>
        <Reveal delay={revealDelay(3)} className="mt-8 flex flex-wrap justify-center gap-4">
          <PillButton href="/sellers" variant="light">
            Build with Moova <ArrowRight className="size-5" aria-hidden />
          </PillButton>
          <PillButton href={SITE_LINKS.careers} variant="secondary">
            Join our journey
          </PillButton>
        </Reveal>
      </div>
      <CityRoad road="var(--color-ink)" className="mt-16 md:mt-[88px]" />
    </section>
  )
}
