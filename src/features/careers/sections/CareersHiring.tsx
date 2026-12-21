import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { HIRING_STEPS } from "../data/content"

/** "Four simple steps, about two weeks.": the hiring process, starting at the step the page invites. */
export function CareersHiring() {
  return (
    <section aria-labelledby="careers-hiring" className="bg-white px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          eyebrow="How we hire"
          title={<span id="careers-hiring">Four simple steps, about two weeks.</span>}
          description="We keep you updated by email or SMS at every step."
          titleClassName="max-w-[600px]"
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HIRING_STEPS.map(({ title, text }, index) => {
            // The first step is the one this page starts: the design draws it as the current one
            const current = index === 0
            return (
              <Reveal as="li" key={title} delay={revealDelay(index)}>
                <div
                  className={cn(
                    "flex h-full gap-4 rounded-[20px] border-2 p-5",
                    current ? "border-ink bg-white shadow-ink" : "border-transparent"
                  )}
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full text-label font-semibold",
                      current ? "bg-action text-white" : "bg-surface-muted text-ink-muted"
                    )}
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={cn("text-[17px] leading-6 font-bold", current ? "text-ink" : "text-ink-soft")}>{title}</h3>
                    <p className="mt-1 text-label-sm leading-[1.5] text-ink-muted">{text}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
