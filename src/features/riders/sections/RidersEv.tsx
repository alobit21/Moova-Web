import { Bike } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { PillButton } from "@/components/brand/PillButton"
import { EvCostPanel } from "@/components/sections/EvCostPanel"
import { useScrollZoom } from "@/hooks/useScrollZoom"

/** "Join the EV bike waitlist" leads to the rider FAQs, where the rider team can be reached. */
const WAITLIST_HREF = "#rider-faq"

/** "Spend less on fuel. Keep more of every trip.": the EV bike, and what it costs to run next to fuel. */
export function RidersEv() {
  const textRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="rider-ev" className="overflow-hidden bg-surface-buyer px-5 pt-[118px] pb-[120px] md:px-10 xl:px-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_560px] lg:gap-10">
        <div ref={textRef}>
          <Reveal>
            <p className="text-eyebrow font-bold text-brand-primary uppercase">Ride electric · Moova EV</p>
            <h2 id="rider-ev" className="mt-[15px] text-mobile-h2 font-bold text-ink md:text-heading-h2 md:leading-[1.02]">
              Spend less on fuel. Keep more of every trip.
            </h2>
            <p className="mt-[15px] max-w-[640px] text-body-lg text-ink-soft">
              Moova EV bikes run for about a third of the cost of a fuel motorcycle. One charge lasts up to three days.
            </p>
            <p className="mt-5 inline-flex h-8 items-center gap-2 rounded-full border-2 border-ink bg-energy px-4 text-label-sm font-semibold text-white">
              <span className="size-2 rounded-full bg-white" aria-hidden />
              Limited EV bikes in the beta fleet
            </p>
            <div className="mt-5">
              <PillButton href={WAITLIST_HREF} className="text-label">
                Join the EV bike waitlist <Bike className="size-5" aria-hidden />
              </PillButton>
            </div>
          </Reveal>
        </div>

        <EvCostPanel />
      </div>
    </section>
  )
}
