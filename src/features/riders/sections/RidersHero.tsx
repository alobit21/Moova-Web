import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { StageWindow } from "@/components/layout/StageWindow"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { HeroScene } from "../components/HeroScene"
import { HeroSkyline } from "../components/HeroSkyline"
import { SCENE_VIEW, STAGE } from "../data/hero"

/** From md (768px) the hero is the design's stage; below it the text reflows. */
const STAGE_FROM_PX = 768
/** The headline and the scene drift up at this share of the scroll (parallax, as in the reference). */
const HERO_PARALLAX = 0.08
/**
 * Where the sticky header ends on the full-size stage (its 28px offset plus its 68px height). The
 * header does not scale with the stage, so a scaled stage drops by the difference to stay clear.
 */
const HEADER_BOTTOM_PX = 96

/** Entrance order, following the design from the top: badge, scene (its disc), headline, then the rest. */
const ORDER = { badge: 0, scene: 1, headline: 2, rest: 3 } as const
/** The scene starts floating once its entrance has settled. */
const SCENE_FLOAT_DELAY_MS = revealDelay(ORDER.scene) + 1200 + ORDER.scene * 80

/**
 * The Riders hero. From md up it is the design's 1440 x 998 stage, scaled down as a whole to fit
 * narrower screens; below md the text stacks over the skyline, with the rider's part of the scene under it.
 */
export function RidersHero() {
  const [sectionRef, fit] = useFitScale<HTMLElement>(STAGE.width, STAGE_FROM_PX)
  const headlineRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  const sceneRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  /** In stage pixels, so it is scaled with the stage back to the header's unscaled height. */
  const headerClearance = HEADER_BOTTOM_PX / fit - HEADER_BOTTOM_PX

  return (
    <section ref={sectionRef} id="riders" className="relative overflow-hidden bg-ink">
      <div
        style={{ zoom: fit, marginTop: headerClearance }}
        className="relative mx-auto px-5 pt-[132px] md:h-[998px] md:w-[1440px] md:p-0"
      >
        <div ref={sceneRef} className="absolute inset-0 hidden md:block">
          <Reveal variant="hero" delay={revealDelay(ORDER.scene)} className="absolute inset-0">
            <HeroScene floatDelay={SCENE_FLOAT_DELAY_MS} />
          </Reveal>
        </div>

        <HeroSkyline />

        <div className="relative flex flex-col items-start md:absolute md:top-[158px] md:left-20">
          <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
            <p className="rounded-full border-2 border-ink bg-reward px-4 py-1.5 text-label-sm font-semibold text-ink">
              For riders
            </p>
          </Reveal>

          <div ref={headlineRef} className="mt-[25px]">
            <Reveal variant="hero" delay={revealDelay(ORDER.headline)}>
              <h1 className="text-mobile-hero font-bold text-white md:text-display-hero md:tracking-[-0.03em]">
                {/* The design breaks after "with" and "Earn"; the closing full stop stays white */}
                Ride with <br className="max-md:hidden" />
                Moova. <span className="text-reward">
                  Earn <br className="max-md:hidden" />
                  with pride
                </span>
                .
              </h1>
            </Reveal>
          </div>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)}>
            <p className="mt-[22px] text-eyebrow font-bold text-reward uppercase">Become a Moova champion.</p>
            <p className="mt-[22px] max-w-[640px] text-body-lg text-white">
              Get delivery requests from online shops near you, keep 80% of every delivery fee, and level up from
              Copper to Platinum.
            </p>
            <p className="mt-[22px] text-label font-semibold text-reward">Download Moova Driver</p>
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-[21.5px] flex flex-wrap gap-3">
            <StoreBadge store="googlePlay" href={SITE_LINKS.driverGooglePlay} tone="light" size="lg" palette="brand" />
            <StoreBadge store="appStore" href={SITE_LINKS.driverAppStore} tone="light" size="lg" palette="brand" />
          </Reveal>
        </div>

        {/* Below md the stage reflows, so the rider's part of it is shown on its own under the text */}
        <StageWindow stage={STAGE} view={SCENE_VIEW} className="-mx-5 mt-10 md:hidden">
          <Reveal variant="hero" delay={revealDelay(ORDER.scene)} className="absolute inset-0">
            <HeroScene floatDelay={SCENE_FLOAT_DELAY_MS} />
          </Reveal>
        </StageWindow>
      </div>
    </section>
  )
}
