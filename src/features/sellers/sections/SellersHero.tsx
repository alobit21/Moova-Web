import type { CSSProperties } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { StageWindow } from "@/components/layout/StageWindow"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { HeroScene } from "../components/HeroScene"
import { ParkedRider } from "@/components/brand/ParkedRider"
import { SCENE_RIDER, SCENE_VIEWS, STAGE } from "../data/hero"

/** From md (768px) the hero is the design's stage; below it the text reflows. */
const STAGE_FROM_PX = 768
/** The headline and the scene drift up at this share of the scroll (parallax, as in the reference). */
const HERO_PARALLAX = 0.08
/**
 * Where the sticky header ends on the full-size stage (its 25px offset plus its 68px height). The
 * header does not scale with the stage, so a scaled stage drops by the difference to stay clear.
 */
const HEADER_BOTTOM_PX = 93

/**
 * Entrance order, continuing after the announcement bar's three items (0-2) and following the
 * design from the top: the scene (its first step sits highest), badge, headline, then the rest.
 */
const ORDER = { scene: 3, badge: 4, headline: 5, rest: 6 } as const
/** The scene starts floating once its entrance has settled. */
const SCENE_FLOAT_DELAY_MS = revealDelay(ORDER.scene) + 1200 + ORDER.scene * 80

/**
 * The Sellers hero. From md up it is the design's 1440 x 1002 stage, scaled down as a whole to fit
 * narrower screens; below md the text stacks over the road, with the scene in two parts under it.
 */
export function SellersHero() {
  const [sectionRef, fit] = useFitScale<HTMLElement>(STAGE.width, STAGE_FROM_PX)
  const headlineRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  const sceneRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  /** In stage pixels, so it is scaled with the stage back to the header's unscaled height. */
  const headerClearance = HEADER_BOTTOM_PX / fit - HEADER_BOTTOM_PX

  return (
    <section ref={sectionRef} id="sellers" className="relative overflow-hidden bg-brand-primary">
      <div
        style={{ zoom: fit, marginTop: headerClearance }}
        className="relative mx-auto px-5 pt-[132px] pb-[236px] md:h-[1002px] md:w-[1440px] md:p-0"
      >
        <Backdrop reach={headerClearance} />

        <div ref={sceneRef} className="absolute inset-0 hidden md:block">
          <Reveal variant="hero" delay={revealDelay(ORDER.scene)} className="absolute inset-0">
            <HeroScene floatDelay={SCENE_FLOAT_DELAY_MS} />
          </Reveal>
        </div>

        <div className="relative flex flex-col items-center text-center md:absolute md:inset-x-0 md:top-[169.5px]">
          <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface-merchant-strong px-4 py-1.5 text-label-sm font-semibold text-brand-primary">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              For online sellers
            </p>
          </Reveal>

          <div ref={headlineRef} className="mt-[21.5px]">
            <Reveal variant="hero" delay={revealDelay(ORDER.headline)}>
              {/* The design sets this headline on a 73px line */}
              <h1 className="text-mobile-hero font-bold text-white md:text-display-h1 md:leading-[1.015]">
                <span className="md:block">Grow your online</span> business.
              </h1>
            </Reveal>
          </div>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)}>
            <p className="mt-[23px] max-w-[560px] text-body-lg text-white/85">
              Run every delivery from one app. keep buyer updated by SMS automatically and turn each order into a
              reason to buy again
            </p>
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-[21px] flex flex-wrap justify-center gap-4">
            <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
            <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-[22px]">
            <p className="rounded-full border-2 border-ink bg-surface-merchant-strong px-4 py-1.5 text-label-sm font-semibold text-brand-primary">
              Free to start · first delivery on us
            </p>
          </Reveal>
        </div>

        <div className="-mx-5 mt-10 grid gap-6 md:hidden">
          <StageWindow stage={STAGE} view={SCENE_VIEWS.start}>
            <Reveal variant="hero" delay={revealDelay(ORDER.scene)} className="absolute inset-0">
              <HeroScene floatDelay={SCENE_FLOAT_DELAY_MS} />
            </Reveal>
          </StageWindow>
          <StageWindow stage={STAGE} view={SCENE_VIEWS.end} aria-hidden>
            <Reveal variant="hero" delay={revealDelay(ORDER.scene)} className="absolute inset-0">
              <HeroScene floatDelay={SCENE_FLOAT_DELAY_MS} />
            </Reveal>
          </StageWindow>
        </div>

        <Reveal
          variant="hero"
          delay={revealDelay(ORDER.rest)}
          className="absolute"
          // Centred on the stage, so on narrow screens it stays where the design has it
          style={{ left: `calc(50% - ${STAGE.width / 2 - SCENE_RIDER.left}px)`, bottom: SCENE_RIDER.bottom, width: SCENE_RIDER.width }}
        >
          <ParkedRider />
        </Reveal>
      </div>
    </section>
  )
}

/* The light the scene sits in, and the road. Drawn on a strip twice the stage's width centred on
   it, so wide screens see the glows fade out rather than stop at the stage's edge, and reaching up
   behind the header clearance. Positions are the stage's, moved by the 720px the strip reaches
   past it on the left, and measured from the bottom so the reach up does not move them. */
const BACKDROP_STYLE: CSSProperties = {
  backgroundImage: [
    "radial-gradient(340px 330px at 1510px calc(100% - 12px), var(--color-reward) 40%, rgb(255 194 51 / 0))",
    "radial-gradient(520px 420px at 2160px calc(100% - 122px), var(--color-action) 40%, rgb(41 102 230 / 0))",
    "radial-gradient(560px 380px at 780px calc(100% - 792px), var(--color-action) 45%, rgb(41 102 230 / 0))",
  ].join(", "),
}

/** The road's lane marks: 40px dashes every 80px, starting 20px in, as in the design. */
const ROAD_STYLE: CSSProperties = {
  backgroundImage: "repeating-linear-gradient(90deg, var(--color-reward) 0 40px, transparent 40px 80px)",
  backgroundSize: "100% 3px",
  backgroundPosition: "20px 32.5px",
  backgroundRepeat: "no-repeat",
}

function Backdrop({ reach }: { reach: number }) {
  return (
    <div
      className="absolute bottom-0 left-1/2 w-[2880px] -translate-x-1/2"
      style={{ ...BACKDROP_STYLE, top: -reach }}
      aria-hidden
    >
      <div className="absolute inset-x-0 bottom-0 h-[67px] bg-ink" style={ROAD_STYLE} />
    </div>
  )
}
