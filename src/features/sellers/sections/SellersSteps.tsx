import type { Ref } from "react"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollSteps } from "@/hooks/useScrollSteps"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { SELLER_STEPS, type SellerStep } from "../data/steps"

/** The step screens are drawn 258px wide in the steps card. */
const STEP_SCREEN_WIDTH = 258

/**
 * "Start delivering in 4 steps.": the section pins while the scroll walks through the steps, the
 * card changing from one to the next (see useScrollSteps). The numbers jump to a step.
 */
export function SellersSteps() {
  const { wrapperRef, sectionRef, panelRef, fillRef, step, goTo } = useScrollSteps(SELLER_STEPS.length)

  return (
    <div ref={wrapperRef} className="relative">
      <section
        ref={sectionRef}
        aria-labelledby="seller-steps"
        className="sticky bg-white px-5 pt-[107px] pb-[98px] md:px-10 xl:px-20"
      >
        <SectionIntro
          align="center"
          eyebrow="Get started"
          title={<span id="seller-steps">Start delivering in 4 steps.</span>}
          description="From download to your first rated delivery in about five minutes."
        />

        <div
          ref={panelRef}
          className="mx-auto mt-[66px] grid max-w-[1280px] overflow-hidden rounded-[24px] border-2 border-ink bg-surface-merchant-strong shadow-ink-panel"
        >
          {SELLER_STEPS.map((item, index) => (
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
  step: SellerStep
  index: number
  current: number
  fillRef?: Ref<HTMLSpanElement>
  onSelect: (index: number) => void
}

/** One step's side of the card. The four lie on top of each other and cross-fade. */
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
        <h3 className="mt-[23px] max-w-[660px] text-mobile-h2 font-bold text-ink md:text-display-h1 md:leading-[1.015]">
          {step.title}
        </h3>
        <p className="mt-6 max-w-[650px] text-body-lg text-ink-soft">{step.description}</p>
        <StepNumbers current={current} fillRef={fillRef} onSelect={onSelect} />
        <div className="mt-6 flex flex-wrap gap-3">
          <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} />
          <StoreBadge store="appStore" href={SITE_LINKS.appStore} />
        </div>
      </div>

      {/* The phone panel is drawn at its design size from 1440 and scaled down below it */}
      <div className="grid h-[600px] w-[420px] place-items-center justify-self-center rounded-[32px] bg-surface-merchant [zoom:0.6] min-[440px]:[zoom:0.7] sm:[zoom:1] lg:justify-self-auto lg:[zoom:0.75] xl:[zoom:0.88] design:[zoom:1]">
        <PhoneFrame src={step.screen} alt={step.screenAlt} width={STEP_SCREEN_WIDTH} />
      </div>
    </div>
  )
}

interface StepNumbersProps {
  current: number
  fillRef?: Ref<HTMLSpanElement>
  onSelect: (index: number) => void
}

/** 01-04: done steps filled, the current one wide with its progress bar under it, the rest outlined. */
function StepNumbers({ current, fillRef, onSelect }: StepNumbersProps) {
  return (
    <ol className="mt-6 flex gap-3">
      {SELLER_STEPS.map((step, index) => {
        const label = String(index + 1).padStart(2, "0")
        const isCurrent = index === current

        return (
          <li key={step.title} className="relative">
            <button
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Step ${index + 1}: ${step.title}`}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "flex h-[52px] items-center justify-center gap-2.5 rounded-full text-label font-semibold transition-[width,background-color] duration-300",
                isCurrent && "w-[120px] bg-action text-white",
                index < current && "w-[52px] bg-brand-primary text-white",
                index > current && "w-[52px] border-2 border-ink bg-white text-ink"
              )}
            >
              {label}
              {isCurrent && <span className="size-3 rounded-full bg-white" aria-hidden />}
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
