import type { CSSProperties } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { ParkedRider } from "@/components/brand/ParkedRider"
import { StageWindow } from "@/components/layout/StageWindow"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { HeroScene } from "../components/HeroScene"
import { TrackCard } from "../components/TrackCard"
import { ROAD, SCENE_RIDER, SCENE_VIEWS, STAGE } from "../data/hero"

/** From md (768px) the hero is the design's stage; below it the text reflows. */
const STAGE_FROM_PX = 768
/** The headline and the scene drift up at this share of the scroll (parallax, as in the reference). */
const HERO_PARALLAX = 0.08
/**
 * Where the sticky header ends on the full-size stage (its 26px offset plus its 68px height). The
 * header does not scale with the stage, so a scaled stage drops by the difference to stay clear.
 */
const HEADER_BOTTOM_PX = 94

/** Entrance order, following the design from the top: the scene (its first step sits highest), badge, headline, then the rest. */
const ORDER = { scene: 0, badge: 1, headline: 2, rest: 3 } as const
/** The scene starts floating once its entrance has settled. */
const SCENE_FLOAT_DELAY_MS = revealDelay(ORDER.scene) + 1200 + ORDER.scene * 80

/** Where "Track a parcel" in the header and every Track link lead. */
export const TRACK_CARD_ID = "track"

interface CustomersHeroProps {
  onTrack: (number: string) => void
  initialNumber: string
  searching: boolean
  error: string | null
}

/**
 * The Customers hero. From md up it is the design's 1440 x 1000 stage, scaled down as a whole to fit
 * narrower screens; below md the text stacks over the road, with the scene in two parts under it.
 */
export function CustomersHero({ onTrack, initialNumber, searching, error }: CustomersHeroProps) {
  const [sectionRef, fit] = useFitScale<HTMLElement>(STAGE.width, STAGE_FROM_PX)
  const headlineRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  const sceneRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })
  /** In stage pixels, so it is scaled with the stage back to the header's unscaled height. */
  const headerClearance = HEADER_BOTTOM_PX / fit - HEADER_BOTTOM_PX

  return (
    <section ref={sectionRef} aria-labelledby="customers-title" className="relative overflow-hidden bg-cream">
      <div
        style={{ zoom: fit, marginTop: headerClearance }}
        className="relative mx-auto px-5 pt-[132px] pb-[236px] md:h-[1000px] md:w-[1440px] md:p-0"
      >
        <Backdrop reach={headerClearance} />

        <div ref={sceneRef} className="absolute inset-0 hidden md:block">
          <Reveal variant="hero" delay={revealDelay(ORDER.scene)} className="absolute inset-0">
            <HeroScene floatDelay={SCENE_FLOAT_DELAY_MS} />
          </Reveal>
        </div>

        <div className="relative flex flex-col items-center text-center md:absolute md:inset-x-0 md:top-[218px]">
          <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
            <p className="inline-flex h-8 items-center gap-2 rounded-full border-2 border-ink bg-surface-buyer px-4 text-label-sm font-semibold text-trust-strong">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              For online buyers
            </p>
          </Reveal>

          <div ref={headlineRef} className="mt-5">
            <Reveal variant="hero" delay={revealDelay(ORDER.headline)}>
              <h1
                id="customers-title"
                className="text-[42px] leading-[1.05] font-bold tracking-[-0.035em] text-ink md:text-[60px]"
              >
                <span className="md:block">Bought it online?</span> Track it here.
              </h1>
            </Reveal>
          </div>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)}>
            <p className="mt-5 max-w-[580px] text-body text-ink-soft md:text-[18px]">
              You saw it, visited the shop, chatted and paid. Enter the MOV- number from your SMS and follow your rider
              to your door.
            </p>
          </Reveal>

          <Reveal variant="hero" delay={revealDelay(ORDER.rest)} className="mt-[22px] w-full max-w-[560px] text-left">
            <TrackCard
              id={TRACK_CARD_ID}
              onTrack={onTrack}
              initialNumber={initialNumber}
              searching={searching}
              error={error}
              className="scroll-mt-[120px]"
            />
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
    "radial-gradient(300px 270px at 1580px calc(100% - 64px), var(--color-reward) 45%, rgb(255 194 51 / 0))",
    "radial-gradient(440px 460px at 2160px calc(100% - 64px), var(--color-surface-merchant) 60%, rgb(238 242 255 / 0))",
    "radial-gradient(520px 600px at 720px calc(100% - 1000px), var(--color-surface-buyer) 58%, rgb(230 248 239 / 0))",
  ].join(", "),
}

/** The road's lane marks: 40px dashes every 80px, starting 20px in, as in the design. */
const ROAD_STYLE: CSSProperties = {
  backgroundImage: "repeating-linear-gradient(90deg, var(--color-reward) 0 40px, transparent 40px 80px)",
  backgroundSize: `100% ${ROAD.dashHeight}px`,
  backgroundPosition: `20px ${ROAD.dashTop}px`,
  backgroundRepeat: "no-repeat",
}

function Backdrop({ reach }: { reach: number }) {
  return (
    <div
      className="absolute bottom-0 left-1/2 w-[2880px] -translate-x-1/2"
      style={{ ...BACKDROP_STYLE, top: -reach }}
      aria-hidden
    >
      <div className="absolute inset-x-0 bottom-0 bg-brand-primary" style={{ ...ROAD_STYLE, height: ROAD.height }} />
    </div>
  )
}
