import type { CSSProperties, ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { PillButton } from "@/components/brand/PillButton"
import { CompanyTabs } from "@/components/layout/CompanyTabs"
import { useFitScale } from "@/hooks/useFitScale"
import { useMediaQuery, WIDE_SCREEN } from "@/hooks/useMediaQuery"
import { FilmStrip } from "../components/FilmStrip"
import { Polaroid } from "../components/Polaroid"
import { HERO_PICTURES, JOURNEY_ID } from "../data/content"
import { useScrollDepth } from "../hooks/useScrollDepth"

/** Entrance order, following the design from the top. */
const ORDER = { eyebrow: 0, headline: 1, line: 2, button: 3 } as const

/** "Every great journey starts before the world notices.": the opening, over a film of Moova's years. */
export function OurStoryHero() {
  const depthRef = useScrollDepth<HTMLElement>()

  return (
    <section ref={depthRef} aria-labelledby="our-story-title" className="overflow-hidden bg-ink">
      {/* Just under the header, whose height follows the screen's width */}
      <CompanyTabs className="pt-[calc(clamp(48px,4.72vw,68px)+60px)]" />

      <div className="mx-auto flex max-w-page flex-col items-center px-5 pt-12 text-center md:px-10 md:pt-14">
        <Reveal variant="hero" delay={revealDelay(ORDER.eyebrow)}>
          <p className="flex items-center gap-1.5 text-eyebrow font-bold text-surface-merchant-strong uppercase">
            Our story · 2023 <ArrowRight className="size-3.5" strokeWidth={3} aria-label="to" /> Today
          </p>
        </Reveal>
        <Reveal variant="hero" delay={revealDelay(ORDER.headline)}>
          <h1
            id="our-story-title"
            className="mt-5 max-w-[860px] text-mobile-hero font-bold text-balance text-white md:text-display-h1 design:text-display-hero"
          >
            Every great journey starts <span className="text-surface-merchant-strong">before the world notices.</span>
          </h1>
        </Reveal>
        <Reveal variant="hero" delay={revealDelay(ORDER.line)}>
          <p className="mt-6 max-w-[660px] text-body text-surface-merchant-strong md:text-body-lg">
            From early prototypes and endless testing to launching our product and working with hundreds of shops, this is the
            story of how we built Moova, learned from the people we serve, and kept moving forward.
          </p>
        </Reveal>
        <Reveal variant="hero" delay={revealDelay(ORDER.button)} className="mt-7">
          <PillButton href={`#${JOURNEY_ID}`} variant="light">
            Start the story <ArrowRight className="size-5" aria-hidden />
          </PillButton>
        </Reveal>
      </div>

      <HangingPictures />

      <p className="pt-3 pb-8 text-center text-label-sm font-semibold text-surface-merchant-strong">Scroll to begin · Chapter 01 — 2023</p>
    </section>
  )
}

/** The design's width, and the size the pictures are drawn at on phones, where they overlap more. */
const SCENE_WIDTH = 1440
const PHONE_ZOOM = 0.72

/** The film strip, with the team, the first printed screens and the first app hanging over it. */
function HangingPictures() {
  const [fitRef, fit] = useFitScale<HTMLDivElement>(SCENE_WIDTH)
  const wide = useMediaQuery(WIDE_SCREEN)

  return (
    <div ref={fitRef} className="mt-8 md:mt-0">
      <div className="relative h-[545px]" style={{ zoom: wide ? fit : PHONE_ZOOM }}>
        <FilmStrip />
        <div className="absolute inset-0 mx-auto max-w-page">
          <HangingCard className="top-[62px] left-[-6px] md:left-[133px]" delay={250} swayTime={6.5} sway={1.4} rise={0.1}>
            <Polaroid picture={HERO_PICTURES.team} caption="The people behind Moova" style={{ width: 296, height: 318, rotate: "7deg" }} />
          </HangingCard>
          <HangingCard className="top-[252px] right-[70px] md:right-[160px]" delay={450} swayTime={7.5} sway={-1.2} rise={0.17}>
            <Polaroid picture={HERO_PICTURES.printedFlows} caption="Printed flows · first tests" style={{ width: 255, height: 250, rotate: "-6deg" }} />
          </HangingCard>
          <HangingCard className="top-[14px] right-3 md:right-[52px]" delay={600} swayTime={5.5} sway={1.8} rise={0.24}>
            <PhoneFrame src={HERO_PICTURES.home.src} alt={HERO_PICTURES.home.alt} width={161} style={{ rotate: "-7.5deg" }} />
          </HangingCard>
        </div>
      </div>
    </div>
  )
}

interface HangingCardProps {
  children: ReactNode
  className: string
  /** When it drops onto the film, in ms */
  delay: number
  /** One sway, in seconds, and how far it turns, in degrees */
  swayTime: number
  sway: number
  /** How far it rises as the hero scrolls away, as a share of the screen's height */
  rise: number
}

function HangingCard({ children, className, delay, swayTime, sway, rise }: HangingCardProps) {
  const motion = { "--delay": `${delay}ms`, "--sway-time": `${swayTime}s`, "--sway": `${sway}deg`, "--rise": rise } as CSSProperties

  return (
    <div className={`hanging-card absolute ${className}`} style={motion}>
      <div>{children}</div>
    </div>
  )
}
