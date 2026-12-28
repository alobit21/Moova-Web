import { ArrowRight, Play } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { CityRoad } from "@/components/brand/CityRoad"
import { PillButton } from "@/components/brand/PillButton"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { StoryTile, TileCaption } from "../components/StoryTile"
import { HERO_CARDS, STORY_SECTIONS, type StoryVideo } from "../data/content"

/** The cards drift up at this share of the scroll (parallax, as in the reference). */
const HERO_PARALLAX = 0.08

/** Entrance order, continuing after the announcement bar's three items (0-2). */
const ORDER = { badge: 3, headline: 4, text: 5, actions: 6 } as const

/** "Behind every growing business is a story worth telling.": the sellers' films over the city. */
export function StoriesHero({ onPlay }: { onPlay: (video: StoryVideo) => void }) {
  const cardsRef = useScrollZoom<HTMLDivElement>({ parallax: HERO_PARALLAX })

  return (
    <section aria-labelledby="stories-title" className="overflow-hidden bg-white pt-[136px] md:pt-[160px]">
      <div className="mx-auto flex max-w-page flex-col items-center px-5 text-center md:px-10 xl:px-20">
        <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
          <p className="inline-flex h-8 items-center gap-2 rounded-full border-2 border-ink bg-surface-merchant-strong px-4 text-label-sm font-semibold text-brand-primary">
            <span className="size-2 rounded-full bg-trust" aria-hidden />
            Seller stories · Real Moova sellers
          </p>
        </Reveal>

        <Reveal variant="hero" delay={revealDelay(ORDER.headline)} className="mt-6">
          <h1 id="stories-title" className="max-w-[900px] text-balance text-mobile-hero font-bold text-ink md:text-display-h1 design:text-display-hero">
            Behind every growing business is <span className="text-action">a story worth telling.</span>
          </h1>
        </Reveal>

        <Reveal variant="hero" delay={revealDelay(ORDER.text)}>
          <p className="mt-6 max-w-[640px] text-body text-ink-soft md:text-body-lg">
            Meet the online sellers who are building their businesses, overcoming everyday challenges, and creating better
            customer experiences with Moova.
          </p>
        </Reveal>

        <Reveal variant="hero" delay={revealDelay(ORDER.actions)} className="mt-7 flex flex-wrap justify-center gap-4">
          <PillButton href={`#${STORY_SECTIONS.more}`}>
            Explore seller stories <ArrowRight className="size-5" aria-hidden />
          </PillButton>
          <PillButton href={`#${STORY_SECTIONS.featured}`} variant="secondary">
            Watch featured story <Play className="size-[18px]" aria-hidden />
          </PillButton>
        </Reveal>
      </div>

      {/* On phones the cards are a row to swipe through; from md they stand tilted side by side */}
      <div className="mt-6 snap-x snap-mandatory overflow-x-auto overflow-y-hidden md:mt-10 md:overflow-visible">
        <div ref={cardsRef} className="w-max origin-left md:w-auto md:origin-[50%_60%]">
          <Reveal variant="hero" delay={revealDelay(ORDER.actions)}>
            <ul className="flex animate-float gap-5 px-5 py-6 [animation-delay:1900ms] motion-reduce:animate-none md:justify-center md:gap-[clamp(20px,2.4vw,34px)]">
              {HERO_CARDS.map(({ picture, name, topic, place }) => (
                <li key={topic} className={cn("w-[260px] shrink-0 snap-center md:w-[clamp(210px,20.9vw,302px)]", place)}>
                  <StoryTile
                    picture={picture}
                    onPlay={onPlay}
                    caption={<TileCaption name={name} text={topic} />}
                    className="aspect-[302/385] w-full rounded-[28px] shadow-ink-lg"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <CityRoad className="mt-8" />
    </section>
  )
}
