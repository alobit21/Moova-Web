import { Bike } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { ParkedRider } from "@/components/brand/ParkedRider"
import { useScrollZoom } from "@/hooks/useScrollZoom"

/** The monthly running cost bars: the fuel bike is the full bar. */
const EV_COSTS = [
  { label: "Fuel motorcycle", amount: 105_000, bar: "bg-energy" },
  { label: "Moova EV bike", amount: 30_000, bar: "bg-trust" },
]

const EV_STATS = [
  { value: "150 km", label: "range per day" },
  { value: "3 days", label: "per full charge" },
  { value: "0", label: "fuel stops" },
]

const FULL_COST = Math.max(...EV_COSTS.map((cost) => cost.amount))
const formatTzs = (amount: number) => `TZS ${amount.toLocaleString("en-US")}`

/**
 * The EV rider parked on top of what a bike costs to run each month, fuel against EV (Riders and
 * Company). Both zoom gently as they scroll by, and rise in after the section's text.
 */
export function EvCostPanel() {
  const bikeRef = useScrollZoom<HTMLDivElement>()
  const cardRef = useScrollZoom<HTMLDivElement>()

  return (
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
