import { Reveal } from "@/components/animation/Reveal"
import { TICKER_ITEMS } from "../data/hero"

/**
 * The live activity row under the hero: the LIVE pill, then what just happened on Moova. The row is
 * cut at the content edge, as in the design.
 */
export function RidersTicker() {
  return (
    <section aria-label="Live on Moova" className="bg-ink">
      <div className="mx-auto max-w-page px-5 md:px-10 xl:px-20">
        <Reveal className="flex h-[88px] items-center overflow-hidden pl-4 whitespace-nowrap">
          <p className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-energy px-4 py-1.5 text-body-sm leading-[17px] font-semibold text-white">
            <span className="size-2 rounded-full bg-white" aria-hidden />
            LIVE
          </p>
          <ul className="flex items-center gap-6 pl-6">
            {TICKER_ITEMS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex shrink-0 items-center gap-2 text-label-sm font-semibold text-white">
                <Icon className="size-[18px] shrink-0 text-reward" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
