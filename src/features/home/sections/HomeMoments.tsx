import { Reveal } from "@/components/animation/Reveal"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useAutoAdvance } from "@/hooks/useAutoAdvance"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { ORDER_MOMENT_MS, ORDER_MOMENTS } from "../data/content"

/** Target of "See how Moova fixes it". */
export const MOMENTS_ID = "moments"

const DURATIONS = ORDER_MOMENTS.map(() => ORDER_MOMENT_MS)

/** The app screens are drawn 236px wide in the phone panel. */
const SCREEN_WIDTH = 236

/**
 * "One order. Five moments. Zero 'uko wapi?'": the steps of an order advance on their own, the phone
 * showing each one's screen (the reference's auto-advancing card). Tapping a step jumps to it.
 */
export function HomeMoments() {
  const { index, setIndex, hold } = useAutoAdvance(DURATIONS)
  const phoneRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id={MOMENTS_ID} aria-labelledby="moments-title" className="bg-white px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          align="center"
          eyebrow="From DM to doorstep"
          title={<span id="moments-title">One order. Five moments. Zero "uko wapi?"</span>}
          description="Follow a real order through the Moova Merchant app. The steps advance on their own, or tap one to jump."
          className="mx-auto max-w-[760px]"
        />

        <div {...hold} className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
          <ol className="flex flex-col gap-2">
            {ORDER_MOMENTS.map((moment, momentIndex) => {
              const active = momentIndex === index
              return (
                <Reveal as="li" key={moment.title} delay={momentIndex * 80}>
                  <button
                    type="button"
                    onClick={() => setIndex(momentIndex)}
                    aria-current={active ? "step" : undefined}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-[18px] border-2 px-4 py-3.5 text-left transition-[border-color,box-shadow,background-color] duration-300 sm:px-5",
                      active ? "border-ink bg-white shadow-ink" : "border-transparent hover:bg-surface-muted"
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-full text-body font-semibold transition-colors duration-300",
                        active ? "bg-action text-white" : "bg-surface-muted text-ink-soft"
                      )}
                    >
                      {String(momentIndex + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className={cn("block text-[17px] font-semibold", active ? "text-ink" : "text-ink-soft")}>{moment.title}</span>
                      <span className="mt-0.5 block text-body-sm text-ink-muted">{moment.text}</span>
                    </span>
                  </button>
                </Reveal>
              )
            })}
          </ol>

          <div ref={phoneRef}>
            <Reveal>
              <div className="grid place-items-center rounded-[28px] border-2 border-ink bg-surface-merchant px-6 py-8">
                <div className="grid">
                  {ORDER_MOMENTS.map((moment, momentIndex) => (
                    <div
                      key={moment.title}
                      aria-hidden={momentIndex !== index}
                      className={cn(
                        "col-start-1 row-start-1 transition-[opacity,translate] duration-[550ms,700ms] ease-[ease,cubic-bezier(0.22,0.8,0.24,1)]",
                        momentIndex !== index && "translate-y-2.5 opacity-0"
                      )}
                    >
                      <PhoneFrame src={moment.screen} alt={moment.screenAlt} width={SCREEN_WIDTH} />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
