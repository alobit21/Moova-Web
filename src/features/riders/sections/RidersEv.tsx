import { Bike } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { ParkedRider } from "@/components/brand/ParkedRider"
import { PillButton } from "@/components/brand/PillButton"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { EV_COSTS, EV_STATS } from "../data/content"

/** "Join the EV bike waitlist" leads to the rider FAQs, where the rider team can be reached. */
const WAITLIST_HREF = "#rider-faq"

const FULL_COST = Math.max(...EV_COSTS.map((cost) => cost.amount))
const formatTzs = (amount: number) => `TZS ${amount.toLocaleString("en-US")}`

/** "Spend less on fuel. Keep more of every trip.": the EV bike, and what it costs to run next to fuel. */
export function RidersEv() {
  const textRef = useScrollZoom<HTMLDivElement>()
  const bikeRef = useScrollZoom<HTMLDivElement>()
  const cardRef = useScrollZoom<HTMLDivElement>()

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

        <div>
          <div ref={bikeRef} className="relative z-10 mx-auto -mb-1.5 w-full max-w-[520px] lg:ml-[22px]">
            <Reveal delay={revealDelay(1)}>
              <ParkedRider />
            </Reveal>
          </div>

          <div ref={cardRef}>
            <Reveal delay={revealDelay(2)}>
              <CostCard />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Operating cost per bike and month, fuel against EV, and what one charge gives. */
function CostCard() {
  return (
    <div className="rounded-[28px] border-2 border-ink bg-white px-5 pt-[37px] pb-8 sm:px-8">
      <p className="flex items-center gap-3 text-label font-semibold text-ink">
        <Bike className="size-6 text-trust-strong" aria-hidden />
        Operating cost per bike / month
      </p>

      <dl className="mt-[26px] flex flex-col gap-6">
        {EV_COSTS.map(({ label, amount, bar }) => (
          <div key={label}>
            <div className="flex items-end justify-between">
              <dt className="text-body text-ink-soft">{label}</dt>
              <dd className="text-heading-h4 font-bold text-ink">{formatTzs(amount)}</dd>
            </div>
            <div className="mt-2 h-4 overflow-hidden rounded-full bg-surface-muted">
              <div
                className={`h-full rounded-full border-2 border-ink ${bar}`}
                style={{ width: `${(amount / FULL_COST) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </dl>

      <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        {EV_STATS.map(({ value, label }) => (
          <li key={label} className="rounded-[16px] bg-surface-buyer px-3 pt-[15px] pb-[15px] sm:px-4">
            <span className="block text-[22px] leading-[1.15] font-bold tracking-[-0.03em] whitespace-nowrap text-trust-strong sm:text-[32px]">{value}</span>
            <span className="mt-1.5 block text-body-sm text-ink-soft">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
