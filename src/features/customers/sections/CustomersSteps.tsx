import type { ReactNode, Ref } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useAutoAdvance } from "@/hooks/useAutoAdvance"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { NotePill } from "../components/NotePill"
import { ParcelCard } from "@/features/tracking/components/ParcelCard"
import { SmsCard } from "@/components/brand/SmsCard"
import { TrackCard } from "@/features/tracking/components/TrackCard"
import { EXAMPLE_PARCEL } from "@/features/tracking/data/example"
import { TRACK_STEPS } from "../data/content"
import { EXAMPLE_NUMBER, SMS_MESSAGES } from "@/components/brand/sms-messages"

/** Each step shows for 4s, as in the reference. */
const DURATIONS_MS = TRACK_STEPS.map(() => 4000)
/** The picture panel is drawn 598px square and scaled down to fit below that. */
const PANEL_SIZE = 598

/** What each step's panel shows, in the step's order. */
const PICTURES: ReactNode[] = [
  <>
    {/* The SMS is the hero's card drawn larger (its type is 1.43x) */}
    <SmsCard message={SMS_MESSAGES.created} code={EXAMPLE_NUMBER} sender={false} className="w-[293px] [zoom:1.43]" />
    <NotePill className="mt-20">{TRACK_STEPS[0].pill}</NotePill>
  </>,
  <>
    <NotePill className="-ml-3 self-start">{TRACK_STEPS[1].pill}</NotePill>
    {/* The hero's track card at the panel's size; a picture here, the real one is up in the hero */}
    <TrackCard initialNumber="" className="mt-7 w-[560px] [zoom:0.93]" />
  </>,
  <>
    <ParcelCard parcel={EXAMPLE_PARCEL} example className="w-[467px]" />
    <NotePill className="mt-[15px]">{TRACK_STEPS[2].pill}</NotePill>
  </>,
]

/**
 * "Your parcel, every step of the way.": the three steps on the left and a picture of each on the
 * right, moving on by themselves (hovering holds them, a step's row jumps to it).
 */
export function CustomersSteps() {
  const { index, setIndex, fillRef, hold } = useAutoAdvance(DURATIONS_MS)
  const zoomRef = useScrollZoom<HTMLDivElement>()
  const [panelRef, panelFit] = useFitScale<HTMLDivElement>(PANEL_SIZE)

  return (
    <section aria-labelledby="track-steps-title" className="bg-white px-5 py-16 md:px-10 md:py-24 xl:px-20">
      <SectionIntro
        align="center"
        size="md"
        eyebrow="Tracking in 3 steps"
        title={<span id="track-steps-title">Your parcel, every step of the way.</span>}
        description="From the shop to your door, you always know where it is and who is bringing it."
      />

      <div ref={zoomRef} className="mx-auto mt-12 max-w-page md:mt-14">
        <Reveal>
          <div
            {...hold}
            className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,560px)_minmax(0,520px)] lg:justify-between lg:gap-10"
          >
            <div>
              <p className="text-eyebrow font-bold text-action uppercase" aria-live="polite">
                Step {index + 1} of {TRACK_STEPS.length}
              </p>
              <div className="mt-[21px] flex gap-2" aria-hidden>
                {TRACK_STEPS.map((step, i) => (
                  <span
                    key={step.title}
                    className={cn("h-[5px] flex-1 rounded-full transition-colors duration-300", i <= index ? "bg-action" : "bg-line")}
                  />
                ))}
              </div>
              <ol className="mt-[21px] grid gap-2.5">
                {TRACK_STEPS.map((step, i) => (
                  <StepRow
                    key={step.title}
                    number={i + 1}
                    title={step.title}
                    description={step.description}
                    active={i === index}
                    fillRef={i === index ? fillRef : undefined}
                    onSelect={() => setIndex(i)}
                  />
                ))}
              </ol>
              <p className="mt-6 flex items-center gap-2.5 text-body text-ink-soft">
                <LoaderIcon className="size-5 shrink-0 text-ink" aria-hidden />
                {TRACK_STEPS[index].note}
              </p>
            </div>

            <div ref={panelRef} className="w-full max-w-[520px] justify-self-center">
              <div
                className={cn(
                  "relative grid overflow-hidden rounded-[32px] border-2 border-ink transition-colors duration-500",
                  TRACK_STEPS[index].panelTone
                )}
                style={{ zoom: panelFit, width: PANEL_SIZE, height: PANEL_SIZE }}
              >
                {PICTURES.map((picture, i) => (
                  <div
                    key={TRACK_STEPS[i].title}
                    inert={i !== index}
                    aria-hidden={i !== index}
                    className={cn(
                      "col-start-1 row-start-1 flex flex-col items-center justify-center px-9 transition-[opacity,translate] duration-[550ms,700ms] ease-[ease,cubic-bezier(0.22,0.8,0.24,1)]",
                      i !== index && "translate-y-2.5 opacity-0"
                    )}
                  >
                    {picture}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

interface StepRowProps {
  number: number
  title: string
  description: string
  active: boolean
  fillRef?: Ref<HTMLSpanElement>
  onSelect: () => void
}

/** A step: the current one is a card with its line and the time bar under it, the others just the title. */
function StepRow({ number, title, description, active, fillRef, onSelect }: StepRowProps) {
  return (
    <li className="relative">
      <button
        type="button"
        onClick={onSelect}
        aria-current={active ? "step" : undefined}
        className={cn(
          "flex min-h-[76px] w-full items-start gap-3.5 rounded-[18px] border-2 p-4 text-left transition-[background-color,border-color,box-shadow] duration-300",
          active ? "border-ink bg-white shadow-ink" : "border-transparent"
        )}
      >
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full text-body-sm font-semibold transition-colors duration-300",
            active ? "bg-action text-white" : "bg-surface-muted text-ink-muted"
          )}
        >
          {String(number).padStart(2, "0")}
        </span>
        <span className="pt-0.5">
          <span className={cn("block text-label font-bold", active ? "text-ink" : "text-ink-muted")}>{title}</span>
          {active && <span className="mt-1 block text-body-sm text-ink-soft">{description}</span>}
        </span>
      </button>
      {active && (
        <span className="absolute inset-x-0 top-full mt-[7px] h-[3px] overflow-hidden rounded-full" aria-hidden>
          <span ref={fillRef} className="block h-full w-0 rounded-full bg-action" />
        </span>
      )}
    </li>
  )
}
