import type { Ref } from "react"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollSteps } from "@/hooks/useScrollSteps"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { RIDER_STEPS, type RiderStep } from "../data/steps"

/** The step screens are drawn 246px wide in the steps card. */
const STEP_SCREEN_WIDTH = 246

/**
 * "From sign-up to online in 7 steps.": the section pins while the scroll walks through the steps, the
 * card changing from one to the next (see useScrollSteps). The numbers jump to a step.
 */
export function RidersSteps() {
  const { wrapperRef, sectionRef, panelRef, fillRef, step, goTo } = useScrollSteps(RIDER_STEPS.length)

  return (
    <div ref={wrapperRef} className="relative">
      <section
        ref={sectionRef}
        aria-labelledby="rider-steps"
        className="sticky bg-ink px-5 pt-[94px] pb-[96px] md:px-10 xl:px-20"
      >
        <SectionIntro
          align="center"
          tone="dark"
          className="mx-auto max-w-[720px]"
          titleClassName="md:leading-[1.08]"
          eyebrow="Join · From sign-up to online"
          title={<span id="rider-steps">From sign-up to online in 7 steps.</span>}
          description="These are the real Moova Driver app screens you will see."
        />

        <div
          ref={panelRef}
          className="mx-auto mt-[47px] grid max-w-[1280px] overflow-hidden rounded-[32px] border-2 border-ink bg-white"
        >
          {RIDER_STEPS.map((item, index) => (
            <StepSlide
              key={item.title}
              step={item}
              index={index}
              current={step}
              fillRef={index === step ? fillRef : undefined}
              onSelect={goTo}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

interface StepSlideProps {
  step: RiderStep
  index: number
  current: number
  fillRef?: Ref<HTMLSpanElement>
  onSelect: (index: number) => void
}

/** One step's side of the card. The seven lie on top of each other and cross-fade. */
function StepSlide({ step, index, current, fillRef, onSelect }: StepSlideProps) {
  const active = index === current

  return (
    <div
      inert={!active}
      aria-hidden={!active}
      className={cn(
        "col-start-1 row-start-1 grid items-center gap-10 p-8 transition-[opacity,translate] duration-[550ms,700ms] ease-[ease,cubic-bezier(0.22,0.8,0.24,1)] md:p-16 lg:h-[600px] lg:grid-cols-[minmax(0,1fr)_auto] lg:py-0 xl:h-[660px] design:h-[716px]",
        !active && "translate-y-2.5 opacity-0"
      )}
    >
      <div>
        <p className="text-eyebrow font-bold text-brand-primary uppercase">{step.eyebrow}</p>
        <h3 className="mt-[22px] max-w-[644px] text-mobile-h2 font-bold text-ink md:text-display-h1 md:leading-none md:tracking-[-0.03em]">
          {step.title}
        </h3>
        <p className="mt-[25px] max-w-[644px] text-body-lg text-ink-soft">{step.description}</p>
        <StepProgress current={current} />
        <StepNumbers current={current} fillRef={fillRef} onSelect={onSelect} />
        <div className="mt-[25px] flex flex-wrap gap-3.5">
          <StoreBadge store="googlePlay" href={SITE_LINKS.driverGooglePlay} size="lg" palette="brand" />
          <StoreBadge store="appStore" href={SITE_LINKS.driverAppStore} size="lg" palette="brand" />
        </div>
      </div>

      {/* The phone panel is drawn at its design size from 1440 and scaled down below it, phones included */}
      <div className="grid h-[592px] w-[440px] place-items-center justify-self-center rounded-[32px] bg-reward [zoom:0.6] min-[440px]:[zoom:0.7] sm:[zoom:1] lg:justify-self-auto lg:[zoom:0.75] xl:[zoom:0.88] design:[zoom:1]">
        <PhoneFrame src={step.screen} alt={step.screenAlt} width={STEP_SCREEN_WIDTH} />
      </div>
    </div>
  )
}

/** A segment per step: done and current ones filled. */
function StepProgress({ current }: { current: number }) {
  return (
    <div className="mt-6 flex max-w-[644px] gap-2" aria-hidden>
      {RIDER_STEPS.map((step, index) => (
        <span key={step.title} className={cn("h-2 flex-1 rounded-full", index <= current ? "bg-action" : "bg-surface-muted")} />
      ))}
    </div>
  )
}

interface StepNumbersProps {
  current: number
  fillRef?: Ref<HTMLSpanElement>
  onSelect: (index: number) => void
}

/** 1-7: done steps in gold, the current one in ink with the bar under it filling, the rest outlined. */
function StepNumbers({ current, fillRef, onSelect }: StepNumbersProps) {
  return (
    <ol className="mt-6 flex flex-wrap gap-2">
      {RIDER_STEPS.map((step, index) => {
        const isCurrent = index === current

        return (
          <li key={step.title} className="relative">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Step ${index + 1}: ${step.title}`}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "grid size-11 place-items-center rounded-full border-2 border-ink text-[18px] font-semibold transition-colors duration-300",
                isCurrent && "bg-ink text-reward",
                index < current && "bg-reward text-ink",
                index > current && "bg-white text-ink"
              )}
            >
              {index + 1}
            </button>
            {isCurrent && (
              <span className="absolute inset-x-0 top-full mt-[3px] h-[3px] overflow-hidden rounded-full bg-ink/12" aria-hidden>
                <span ref={fillRef} className="block h-full w-0 rounded-full bg-action" />
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
