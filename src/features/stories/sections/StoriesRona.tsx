import { useState, type FocusEvent, type KeyboardEvent } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { useAutoAdvance } from "@/hooks/useAutoAdvance"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"
import { RonaBoard } from "../components/RonaBoard"
import { RONA_CHAPTERS, STORY_SECTIONS } from "../data/content"

/** Each chapter shows for 5s, as in the reference. */
const DURATIONS_MS = RONA_CHAPTERS.map(() => 5000)
const COUNT = RONA_CHAPTERS.length

const ARROW_CLASS =
  "grid size-[52px] cursor-pointer place-items-center rounded-full border-2 border-ink bg-white text-ink shadow-ink motion-press focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-reward"

/**
 * "Five orders in 20 minutes.": Rona Shop's story in four chapters that move on by themselves. The
 * time holds while the card is hovered, used from the keyboard, or off the screen.
 */
export function StoriesRona() {
  const [cardRef, inView] = useInView<HTMLDivElement>({ threshold: 0.25, triggerOnce: false })
  const [focused, setFocused] = useState(false)
  const { index, setIndex, fillRef, hold } = useAutoAdvance(DURATIONS_MS, { paused: !inView || focused })
  const chapter = RONA_CHAPTERS[index]

  const onBlur = (event: FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  const showPrevious = () => setIndex((index + COUNT - 1) % COUNT)
  const showNext = () => setIndex((index + 1) % COUNT)
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") showPrevious()
    if (event.key === "ArrowRight") showNext()
  }

  return (
    <section id={STORY_SECTIONS.rona} aria-labelledby="rona-title" className="bg-white px-5 pb-20 md:px-10 md:pb-[110px] xl:px-20">
      <Reveal className="mx-auto max-w-[1280px]">
        <div
          ref={cardRef}
          {...hold}
          onFocus={() => setFocused(true)}
          onBlur={onBlur}
          onKeyDown={onKeyDown}
          className="rounded-[32px] border-2 border-ink bg-action px-3 py-10 shadow-ink-lg sm:px-8 md:rounded-[40px] lg:px-[56px] lg:py-14"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,362px)] lg:items-end lg:gap-10">
            <div>
              <p className="text-eyebrow font-bold text-surface-merchant-strong uppercase">Inside the story · Rona Shop</p>
              <h2 id="rona-title" className="mt-3 text-mobile-h2 font-bold text-white md:text-heading-h2 design:text-[52px]">
                Five orders in 20 minutes. <span className="lg:block">But where were all the drivers?</span>
              </h2>
            </div>
            {/* The chapters' texts share one place, so the card keeps its height */}
            <div className="grid">
              {RONA_CHAPTERS.map(({ label, text }, i) => (
                <p
                  key={label}
                  aria-hidden={i !== index}
                  className={cn(
                    "col-start-1 row-start-1 text-body text-surface-merchant-strong transition-opacity duration-500 md:text-body-lg",
                    i !== index && "opacity-0"
                  )}
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 lg:mt-11">
            <RonaBoard chapter={chapter} />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-10">
            <ol className="flex gap-2 sm:gap-3">
              {RONA_CHAPTERS.map(({ label }, i) => {
                const active = i === index
                return (
                  <li key={label} className="relative">
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-current={active ? "step" : undefined}
                      aria-label={`Chapter ${i + 1}: ${label}`}
                      className={cn(
                        "flex h-[52px] cursor-pointer items-center gap-2.5 rounded-full border-2 border-ink px-2 text-label font-semibold whitespace-nowrap text-ink transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-reward",
                        active ? "bg-white sm:pr-5" : "bg-brand-primary"
                      )}
                    >
                      <span className={cn("grid size-8 place-items-center rounded-full text-label-sm font-semibold", active ? "bg-surface-merchant-strong" : "bg-white")}>
                        0{i + 1}
                      </span>
                      {active && <span className="max-sm:hidden">{label}</span>}
                    </button>
                    {active && (
                      <span className="absolute inset-x-4 top-full mt-2 h-[3px] overflow-hidden rounded-full bg-white/25" aria-hidden>
                        <span ref={fillRef} className="block h-full w-0 bg-white" />
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>

            <div className="flex gap-3 max-sm:hidden">
              <button type="button" aria-label="Previous chapter" onClick={showPrevious} className={ARROW_CLASS}>
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button type="button" aria-label="Next chapter" onClick={showNext} className={ARROW_CLASS}>
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
