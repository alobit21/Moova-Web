import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { CityRoad } from "@/components/brand/CityRoad"
import { COMPANY_CITY } from "@/components/brand/city-skyline"
import { useScrollZoom } from "@/hooks/useScrollZoom"

/** The headline drifts up at this share of the scroll (parallax, as in the reference). */
const HERO_PARALLAX = 0.08

/** Entrance order: badge, headline, then the line under it. */
const ORDER = { badge: 0, headline: 1, line: 2 } as const

/** "Building trust in African commerce.": the company's promise over the city the riders deliver through. */
export function CompanyHero() {
  const headlineRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })

  return (
    <section aria-labelledby="company-title" className="overflow-hidden bg-cream pt-[150px] md:pt-[157px]">
      <div className="mx-auto flex max-w-page flex-col items-center px-5 text-center md:px-10 xl:px-20">
        <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
          <p className="inline-flex h-8 items-center rounded-full border-2 border-brand-primary bg-surface-merchant-strong px-4 text-label-sm font-semibold text-brand-primary">
            Our story
          </p>
        </Reveal>

        <div ref={headlineRef} className="mt-6">
          <Reveal variant="hero" delay={revealDelay(ORDER.headline)}>
            <h1
              id="company-title"
              className="max-w-[1100px] text-mobile-hero font-bold text-ink md:text-display-h1 design:text-display-hero"
            >
              Building <span className="text-brand-primary">trust</span> in African commerce.
            </h1>
          </Reveal>
        </div>

        <Reveal variant="hero" delay={revealDelay(ORDER.line)}>
          <p className="mt-7 text-eyebrow font-bold text-brand-primary uppercase">One delivery at a time.</p>
        </Reveal>
      </div>

      <CityRoad colors={COMPANY_CITY} road="var(--color-ink)" className="mt-16 md:mt-[72px]" />
    </section>
  )
}
