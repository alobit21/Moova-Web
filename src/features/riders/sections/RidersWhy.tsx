import { useEffect, useState } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useInView } from "@/hooks/useInView"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { RIDER_REASONS, type RiderReason } from "../data/content"

/** A card starts floating once its entrance has settled (the reference's 1200ms, plus 80ms a card). */
const FLOAT_AFTER_MS = 1200
const FLOAT_STAGGER_MS = 80

/** "Why riders choose Moova.": three cards, each with the app screen that proves it. */
export function RidersWhy() {
  return (
    <section aria-labelledby="rider-why" className="bg-ink px-5 pt-[94px] pb-[96px] md:px-10 xl:px-20">
      <SectionIntro
        align="center"
        tone="dark"
        titleClassName="md:leading-[1.08]"
        eyebrow="Why Moova"
        title={<span id="rider-why">Why riders choose Moova.</span>}
        description="Orders come to you, your cash stays yours, and every delivery moves you up."
      />

      <ul className="mx-auto mt-[50px] grid max-w-[1280px] gap-6 md:grid-cols-3">
        {RIDER_REASONS.map((reason, index) => (
          <ReasonCard key={reason.title} reason={reason} index={index} />
        ))}
      </ul>
    </section>
  )
}

/** Grows in with the scroll, then floats; lifts on hover. */
function ReasonCard({ reason, index }: { reason: RiderReason; index: number }) {
  const zoomRef = useScrollZoom<HTMLLIElement>()
  const [inViewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
  const [floating, setFloating] = useState(false)

  useEffect(() => {
    if (!inView) return
    const timer = window.setTimeout(() => setFloating(true), FLOAT_AFTER_MS + index * FLOAT_STAGGER_MS)
    return () => clearTimeout(timer)
  }, [inView, index])

  return (
    <li ref={zoomRef}>
      <div ref={inViewRef} className={cn(floating && "animate-float motion-reduce:animate-none")}>
        <Reveal delay={revealDelay(index)}>
          <article
            className={cn(
              "flex h-[620px] flex-col overflow-hidden rounded-[32px] border-2 border-ink px-8 pt-[43px] pb-10 motion-lift",
              reason.tone
            )}
          >
            <h3 className="text-mobile-h2 font-bold text-ink md:text-heading-h2 md:leading-[1.02]">{reason.title}</h3>
            <p className="mt-[11px] text-body text-ink">{reason.description}</p>
            <div className="mt-3 flex min-h-0 flex-1 justify-center overflow-hidden">
              <PhoneFrame src={reason.screen} alt={reason.screenAlt} className="h-max shadow-none" />
            </div>
          </article>
        </Reveal>
      </div>
    </li>
  )
}
