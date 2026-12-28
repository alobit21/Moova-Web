import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { HERO_PHOTOS, type HeroPhoto } from "../data/content"

/** Entrance order, following the design from the top: badge, heading, line, buttons, then the photos. */
const ORDER = { badge: 0, headline: 1, line: 2, buttons: 3, photos: 1 } as const

interface CareersHeroProps {
  /** The ids of the sections the two buttons lead to */
  rolesId: string
  applyId: string
}

/** "Help us build trust into African commerce.": Careers opens with the invitation, beside the people Moova works for. */
export function CareersHero({ rolesId, applyId }: CareersHeroProps) {
  return (
    <section aria-labelledby="careers-title" className="overflow-hidden bg-cream px-5 pt-12 pb-20 md:px-10 md:pt-14 md:pb-[110px] xl:px-20">
      <div className="mx-auto grid max-w-page items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,580px)] lg:gap-10">
        <div className="max-w-[660px]">
          <Reveal delay={revealDelay(ORDER.badge)}>
            <p className="inline-flex h-8 items-center gap-2 rounded-full border-2 border-ink bg-energy px-4 text-label-sm font-semibold text-white">
              <span className="size-2 rounded-full bg-white" aria-hidden />
              We're hiring · Dar es Salaam
            </p>
          </Reveal>

          <Reveal delay={revealDelay(ORDER.headline)} className="mt-6">
            <h1 id="careers-title" className="text-mobile-hero font-bold text-ink md:text-display-h1 design:text-display-hero">
              Help us build trust into African commerce.
            </h1>
          </Reveal>

          <Reveal delay={revealDelay(ORDER.line)}>
            <p className="mt-6 text-body md:text-body-lg text-ink-soft">
              Moova helps online sellers deliver with proof, riders earn with pride and buyers receive with peace of
              mind. Join a small team doing work that shows up in thousands of deliveries.
            </p>
          </Reveal>

          <Reveal delay={revealDelay(ORDER.buttons)} className="mt-8 flex flex-wrap gap-4">
            <PillButton href={`#${rolesId}`}>
              See open roles <ArrowRight className="size-5" aria-hidden />
            </PillButton>
            <PillButton href={`#${applyId}`} variant="secondary">
              Send your application
            </PillButton>
          </Reveal>
        </div>

        {/* The 1440 design's 580 x 640 group, scaled with the column */}
        <div className="relative mx-auto aspect-[580/640] w-full max-w-[440px] lg:max-w-[580px]">
          {HERO_PHOTOS.map((photo, index) => (
            <PhotoCard key={photo.label} photo={photo} delay={revealDelay(ORDER.photos + index)} />
          ))}
        </div>
      </div>
    </section>
  )
}

/** One tilted photo card with its label underneath. */
function PhotoCard({ photo, delay }: { photo: HeroPhoto; delay: number }) {
  const { label, photo: src, alt, left, top, width, rotate } = photo

  return (
    <Reveal delay={delay} className="absolute" style={{ left, top, width }}>
      <figure
        style={{ rotate: `${rotate}deg` }}
        className="rounded-[clamp(16px,1.6vw,22px)] border-[3px] border-ink bg-white p-[4%] pb-0 shadow-ink-lg"
      >
        <img src={src} alt={alt} className="aspect-square w-full rounded-[6px] object-cover" />
        <figcaption className="py-[5%] pl-1 text-[clamp(14px,1.2vw,17px)] font-bold text-ink">{label}</figcaption>
      </figure>
    </Reveal>
  )
}
