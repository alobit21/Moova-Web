import { ArrowRight, MapPin } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { CityRoad } from "@/components/brand/CityRoad"
import { PillButton } from "@/components/brand/PillButton"
import { SmartLink } from "@/components/brand/SmartLink"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { HeroMockups } from "../components/HeroMockups"
import { QUOTE_ID } from "./HomeQuote"

/** The hero's headline and scene drift up at this share of the scroll (parallax, as in the reference). */
const HERO_PARALLAX = 0.08

/**
 * Entrance order, continuing after the announcement bar's three items (0-2):
 * badge, headline, scene, then the rest of the column together.
 */
const ORDER = { badge: 3, headline: 4, scene: 5, rest: 6 } as const
/** The scene starts floating once its entrance has settled. */
const SCENE_FLOAT_DELAY_MS = revealDelay(ORDER.scene) + 1200 + ORDER.scene * 80

export function HomeHero() {
  const headlineRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  const sceneRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })

  return (
    <section id="home" className="overflow-hidden pt-[52px]">
      <div className="mx-auto grid max-w-page gap-x-10 gap-y-12 px-5 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto] xl:px-20">
        <div>
          <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface-merchant-strong px-4 py-1 text-body-sm font-semibold text-ink">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              300+ online sellers deliver with Moova
            </p>
          </Reveal>

          <div ref={headlineRef} className="mt-5">
            <Reveal variant="hero" delay={revealDelay(ORDER.headline)}>
              <h1 className="text-mobile-hero font-bold text-ink lg:text-display-h1 design:text-display-hero">
                Sell on <span className="block text-brand-primary">Instagram.</span> Deliver with proof.
              </h1>
            </Reveal>
          </div>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)}>
            <p className="mt-6 text-eyebrow font-bold text-brand-primary uppercase">
              Built for Instagram, TikTok &amp; Facebook sellers in Tanzania.
            </p>
            <p className="mt-6 max-w-[580px] text-body-lg text-ink-soft">
              Create deliveries in seconds, let buyers track every step by SMS, and collect verified reviews that win
              your next customer. Free to start.
            </p>
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-6 flex flex-wrap gap-4">
            <PillButton href={SITE_LINKS.startFree}>
              Start free <ArrowRight className="size-5" aria-hidden />
            </PillButton>
            <PillButton href={`#${QUOTE_ID}`} variant="secondary">
              Get a quote <MapPin className="size-5" aria-hidden />
            </PillButton>
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="w-full text-body-sm font-medium text-ink-muted sm:w-auto">or get the app:</span>
            <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} />
            <StoreBadge store="appStore" href={SITE_LINKS.appStore} />
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-6">
            <SmartLink
              href={SITE_LINKS.track}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-[17px] font-semibold text-brand-primary motion-press"
            >
              Waiting for an order? Track it here <ArrowRight className="size-5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>

        <div ref={sceneRef} className="flex justify-center lg:mt-[132px] lg:block">
          <Reveal variant="hero" delay={revealDelay(ORDER.scene)}>
            <HeroMockups floatDelay={SCENE_FLOAT_DELAY_MS} />
          </Reveal>
        </div>
      </div>

      <CityRoad className="mt-[72px]" />
    </section>
  )
}
