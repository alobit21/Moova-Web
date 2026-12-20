import type { Ref } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useAutoAdvance } from "@/hooks/useAutoAdvance"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { GoalRider } from "../components/GoalRider"
import { GoalScene } from "../components/GoalScene"
import { LevelLadder } from "../components/LevelLadder"
import { ReputationCard } from "../components/ReputationCard"
import { GOAL, GOAL_MOMENTS, SCENE, type GoalMoment } from "../data/daily-goal"

const DURATIONS_MS = GOAL_MOMENTS.map((moment) => moment.durationMs)

/** The cross-fade between moments, as in the reference's auto-advancing cards. */
const FADE = "transition-[opacity,translate] duration-[550ms,700ms] ease-[ease,cubic-bezier(0.22,0.8,0.24,1)]"

/**
 * "Every trip is a step forward.": the five levels, the rider's public profile ("Your level is your CV."),
 * then Juma's day, morning to evening, in a card that moves on by itself (hovering holds it). The rider
 * drives from stop to stop as the day goes on.
 */
export function RidersLevels() {
  const { index, setIndex, fillRef, hold } = useAutoAdvance(DURATIONS_MS)
  const zoomRef = useScrollZoom<HTMLDivElement>()
  const [sceneRef, sceneFit] = useFitScale<HTMLDivElement>(SCENE.width)

  return (
    <section aria-labelledby="rider-levels" className="bg-surface-rider px-5 pt-[118px] pb-[120px] md:px-10 xl:px-20">
      <SectionIntro
        align="center"
        className="mx-auto max-w-[760px]"
        titleClassName="md:leading-[1.08]"
        eyebrow="Michezo Hub · Levels"
        title={<span id="rider-levels">Every trip is a step forward.</span>}
        description="Each verified delivery earns 10 points. Points raise your level. Your level is public to shops, and it carries you closer to the money goal you set."
      />

      <div className="mx-auto mt-[49px] max-w-[1280px]">
        <LevelLadder />
      </div>

      <div className="mx-auto mt-[47px] max-w-[1280px]">
        <ReputationCard />
      </div>

      <div ref={zoomRef} className="mx-auto mt-12 max-w-[1280px]">
        <Reveal>
          <div
            {...hold}
            className="grid gap-8 rounded-[32px] border-2 border-ink bg-white p-4 shadow-ink md:px-6 md:py-[22px] lg:grid-cols-[minmax(0,720fr)_minmax(0,460fr)] lg:gap-12"
          >
            {/* The scene is drawn at its design size and scaled to the column */}
            <div ref={sceneRef} className="overflow-hidden rounded-[24px]">
              <div className="relative" style={{ zoom: sceneFit, width: SCENE.width, height: SCENE.height }}>
                {GOAL_MOMENTS.map((moment, i) => (
                  <div key={moment.time} className={cn("absolute inset-0", FADE, i !== index && "translate-y-2.5 opacity-0")}>
                    <GoalScene moment={moment} />
                  </div>
                ))}
                <GoalRider x={GOAL_MOMENTS[index].riderX} />
              </div>
            </div>

            <div className="grid items-center">
              {GOAL_MOMENTS.map((moment, i) => (
                <MomentText
                  key={moment.time}
                  moment={moment}
                  position={i}
                  active={i === index}
                  fillRef={i === index ? fillRef : undefined}
                  onSelect={setIndex}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <p className="mt-[46px] text-center text-eyebrow font-bold text-ink-soft uppercase">
          Point ranges are from the Moova Driver app. Unlocks are proposed: confirm before launch.
        </p>
      </Reveal>
    </section>
  )
}

interface MomentTextProps {
  moment: GoalMoment
  /** Which moment of the day this is */
  position: number
  active: boolean
  fillRef?: Ref<HTMLSpanElement>
  onSelect: (index: number) => void
}

/** What the card says at one moment. The three lie on top of each other and cross-fade. */
function MomentText({ moment, position, active, fillRef, onSelect }: MomentTextProps) {
  const done = moment.progress === 100

  return (
    <div inert={!active} aria-hidden={!active} className={cn("col-start-1 row-start-1", FADE, !active && "translate-y-2.5 opacity-0")}>
      <p className="text-eyebrow font-bold text-brand-primary uppercase">{moment.eyebrow}</p>
      <h3 className="mt-[19px] text-mobile-h2 font-bold text-ink md:text-heading-h2 md:leading-[1.02]">{moment.title}</h3>
      <p className="mt-[19px] text-body text-ink-soft">{moment.description}</p>

      <div
        className={cn(
          "mt-5 rounded-[20px] px-5 pt-[19px] pb-[18px]",
          done ? "border-2 border-ink bg-surface-buyer" : "border border-line bg-surface-muted"
        )}
      >
        <p className="flex justify-between text-label font-semibold text-ink">
          <span>Today's goal</span>
          <span>{GOAL}</span>
        </p>
        <div className="mt-3 h-3.5 overflow-hidden rounded-full border-2 border-ink bg-white">
          <div
            className={cn("h-full rounded-full", done ? "bg-trust" : "bg-reward")}
            style={{ width: `${moment.progress}%` }}
          />
        </div>
        <p className="mt-3 text-label-sm text-ink-muted">Kept today (80%)</p>
        <p className="flex items-end justify-between">
          <span className={cn("text-heading-h3 font-bold", done ? "text-trust-strong" : "text-ink")}>{moment.kept}</span>
          <span className={cn("text-label font-semibold", done ? "text-trust-strong" : "text-brand-primary")}>{moment.trips}</span>
        </p>
      </div>

      <ol className="mt-5 grid grid-cols-3 gap-3">
        {GOAL_MOMENTS.map((step, i) => (
          <li key={step.time} className="relative">
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={i === position ? "step" : undefined}
              className={cn(
                "w-full text-left text-label-sm outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-action",
                i === position ? "font-semibold text-ink" : "text-ink-muted"
              )}
            >
              <span className={cn("block h-1.5 rounded-full", i <= position ? "bg-action" : "bg-surface-muted")} aria-hidden />
              <span className="mt-1.5 block">
                {step.time} {step.label}
              </span>
            </button>
            {/* The bar under the moment showing fills over its time, as the reference's progress fill */}
            {i === position && active && (
              <span className="absolute inset-x-0 top-full mt-[3px] h-[3px] overflow-hidden rounded-full bg-ink/12" aria-hidden>
                <span ref={fillRef} className="block h-full w-0 rounded-full bg-action" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
