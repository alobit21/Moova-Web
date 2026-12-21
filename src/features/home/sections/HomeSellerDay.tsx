import type { Ref } from "react"
import { ArrowRight, Bike, MapPin } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { PillButton } from "@/components/brand/PillButton"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useAutoAdvance } from "@/hooks/useAutoAdvance"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { SELLER_DAY, type SellerDayMoment } from "../data/content"
import { SellerDayScene } from "../components/SellerDayScene"

const DURATIONS = SELLER_DAY.map((moment) => moment.durationMs)
const LAST = SELLER_DAY.length - 1

/**
 * "Every online seller knows this day.": four moments of a seller's day in one card, each staying a
 * few seconds while its tab fills, then the next (the reference's auto-advancing card). Hovering holds
 * it; a tab jumps to its moment.
 */
export function HomeSellerDay() {
  const { index, setIndex, fillRef, hold } = useAutoAdvance(DURATIONS)

  return (
    <section aria-labelledby="seller-day-title" className="bg-brand-primary px-5 pt-24 pb-24 md:px-10 md:pt-[120px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          tone="blue"
          align="center"
          eyebrow="Sound familiar?"
          title={<span id="seller-day-title">Every online seller knows this day.</span>}
          description="We lived it in a small shop in Makumbusho. Maybe you are living it right now."
          className="mx-auto max-w-[760px]"
        />

        <Reveal className="mt-14">
          <div
            {...hold}
            className="mx-auto grid max-w-[1180px] overflow-hidden rounded-[28px] border-2 border-ink bg-white p-4 shadow-ink-lg md:p-5"
          >
            {SELLER_DAY.map((moment, momentIndex) => (
              <MomentSlide
                key={moment.tab}
                moment={moment}
                index={momentIndex}
                current={index}
                fillRef={momentIndex === index ? fillRef : undefined}
                onSelect={setIndex}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

interface MomentSlideProps {
  moment: SellerDayMoment
  index: number
  current: number
  fillRef?: Ref<HTMLSpanElement>
  onSelect: (index: number) => void
}

/** One moment: its scene on the left, its story on the right. The four lie on top of each other and cross-fade. */
function MomentSlide({ moment, index, current, fillRef, onSelect }: MomentSlideProps) {
  const active = index === current

  return (
    <div
      inert={!active}
      aria-hidden={!active}
      className={cn(
        "col-start-1 row-start-1 grid items-start gap-8 transition-[opacity,translate] duration-[550ms,700ms] ease-[ease,cubic-bezier(0.22,0.8,0.24,1)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12",
        !active && "translate-y-2.5 opacity-0"
      )}
    >
      <SellerDayScene index={index} />

      <div className="px-2 pb-4 lg:pr-6 lg:pb-0">
        <p className="text-eyebrow font-bold text-brand-primary uppercase">{moment.eyebrow}</p>
        <h3 className="mt-4 text-[30px] leading-[1.1] font-bold tracking-[-0.03em] text-ink md:text-[40px]">{moment.title}</h3>
        <p className="mt-4 text-body text-ink-soft md:text-[18px] md:leading-[1.6]">{moment.text}</p>

        {index === LAST && (
          <>
            <p className="mt-5 text-[20px] font-bold text-brand-primary">Moova: be trusted from the first click.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <PillButton href="/sellers" size="md">
                I sell online <ArrowRight className="size-5" aria-hidden />
              </PillButton>
              <PillButton href="/riders" size="md" variant="secondary">
                I ride <Bike className="size-5" aria-hidden />
              </PillButton>
              <PillButton href={SITE_LINKS.track} size="md" variant="secondary">
                Track a parcel <MapPin className="size-5" aria-hidden />
              </PillButton>
            </div>
          </>
        )}

        <MomentTabs current={current} fillRef={fillRef} onSelect={onSelect} />
      </div>
    </div>
  )
}

/** A bar per moment: past ones full, the current one filling over its time. Each jumps to its moment. */
function MomentTabs({ current, fillRef, onSelect }: Omit<MomentSlideProps, "moment" | "index">) {
  return (
    <ol className="mt-6 grid grid-cols-4 gap-3">
      {SELLER_DAY.map((moment, index) => (
        <li key={moment.tab}>
          <button
            type="button"
            onClick={() => onSelect(index)}
            aria-current={index === current ? "step" : undefined}
            className="group w-full text-left"
          >
            <span className="relative block h-1 overflow-hidden rounded-full bg-surface-muted">
              <span
                ref={index === current ? fillRef : undefined}
                className={cn("absolute inset-y-0 left-0 rounded-full bg-action", index < current ? "w-full" : "w-0")}
              />
            </span>
            <span
              className={cn(
                "mt-2 block text-label-sm font-medium transition-colors group-hover:text-ink",
                index === current ? "font-semibold text-ink" : "text-ink-muted"
              )}
            >
              {moment.tab}
            </span>
          </button>
        </li>
      ))}
    </ol>
  )
}
