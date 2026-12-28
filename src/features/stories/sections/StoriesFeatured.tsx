import { ArrowRight, Play } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { pillButton } from "@/components/brand/pill-button"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { StoryTile, TileCaption } from "../components/StoryTile"
import { STORY_SECTIONS, TULIZA_PICTURE, TULIZA_VIDEO, type StoryVideo } from "../data/content"

/** The featured story: Tuliza Ngozi, who sells live without stopping to find drivers. */
export function StoriesFeatured({ onPlay }: { onPlay: (video: StoryVideo) => void }) {
  const cardRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id={STORY_SECTIONS.featured} aria-labelledby="featured-title" className="overflow-hidden bg-white px-5 pt-12 pb-20 md:px-10 md:pb-24 xl:px-20">
      <div ref={cardRef} className="mx-auto max-w-[1280px] origin-[50%_60%]">
        <Reveal>
          <article className="grid items-center gap-8 rounded-[32px] border-2 border-ink bg-surface-merchant-strong p-4 shadow-ink-lg md:rounded-[40px] md:p-8 lg:grid-cols-[minmax(0,700fr)_minmax(0,460fr)] lg:gap-[clamp(28px,3.3vw,48px)]">
            <StoryTile
              picture={TULIZA_PICTURE}
              onPlay={onPlay}
              caption={<TileCaption name="Tuliza Ngozi" text="Watch: selling live without stopping for drivers" />}
              className="aspect-[4/5] w-full rounded-[28px] shadow-ink-lg sm:aspect-[700/518]"
            />

            <div className="px-2 pb-4 md:px-0 md:pb-0">
              <p className="text-eyebrow font-bold text-brand-primary uppercase">Featured story · Delivery operations</p>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-action text-label-sm font-semibold text-white" aria-hidden>
                  TN
                </span>
                <div>
                  <p className="text-label font-bold text-ink">Tuliza Ngozi</p>
                  <p className="text-body-sm text-ink-soft">Online seller · Sells through live sessions</p>
                </div>
              </div>
              <h2 id="featured-title" className="mt-5 text-[26px] leading-[1.16] font-bold tracking-[-0.02em] text-ink xl:text-[31px]">
                She was losing time finding drivers. Now she can keep selling without leaving her live.
              </h2>
              <p className="mt-4 text-body text-ink-soft">
                Every time a customer asked for delivery, Tuliza had to stop her live session, search for a nearby driver and
                arrange the drop-off. With Moova she creates the delivery in the app, and a nearby driver comes to her shop to
                collect it.
              </p>

              <dl className="mt-5 grid gap-3">
                <div className="flex items-center gap-3">
                  <dt className="shrink-0 rounded-full border-2 border-ink bg-white px-4 py-1 text-label-sm font-semibold text-ink">Before</dt>
                  <dd className="text-body text-ink">Left her live to find a driver for each order.</dd>
                </div>
                <div className="flex items-center gap-3">
                  <dt className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink bg-surface-buyer px-4 py-1 text-label-sm font-semibold text-trust-strong">
                    <span className="size-2 rounded-full bg-trust" aria-hidden />
                    With Moova
                  </dt>
                  <dd className="text-body text-ink">Creates the order in the app. The driver comes to her.</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
                <button type="button" onClick={() => onPlay(TULIZA_VIDEO)} className={pillButton({ className: "cursor-pointer" })}>
                  Watch her story <Play className="size-[18px]" aria-hidden />
                </button>
                <a href={`#${STORY_SECTIONS.smartSales}`} className="inline-flex items-center gap-3 text-label font-semibold text-brand-primary motion-press-text">
                  Read the full story <ArrowRight className="size-[18px]" aria-hidden />
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
