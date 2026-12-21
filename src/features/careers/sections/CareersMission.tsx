import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { MISSION_STATS } from "../data/content"

/** "Our mission", and what it has added up to so far. The heading zooms in as it scrolls up (as in the reference). */
export function CareersMission() {
  const headingRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="careers-mission" className="bg-brand-primary px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto max-w-page">
        <div ref={headingRef}>
          <SectionIntro
            tone="dark"
            align="center"
            eyebrow="Our mission"
            title={
              <span id="careers-mission">
                To serve human lives: building connections, creating opportunities, empowering people.
              </span>
            }
            description="Every delivery carries someone's business, income and peace of mind. That is the work."
            className="mx-auto max-w-[800px]"
          />
        </div>

        <dl className="mt-12 grid gap-4 sm:grid-cols-3 md:gap-6">
          {MISSION_STATS.map(({ value, label }, index) => (
            <Reveal key={label} delay={revealDelay(index)} className="flex flex-col-reverse items-center rounded-[24px] bg-white/8 px-6 py-7 text-center">
              <dt className="mt-1 text-body-sm text-white/85">{label}</dt>
              <dd className="text-[36px] leading-none font-bold tracking-[-0.03em] text-reward md:text-stat">{value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
