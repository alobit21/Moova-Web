import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { BETA_STATS } from "../data/content"

/** "Early results validate the demand.": the beta's numbers so far. */
export function CompanyBeta() {
  return (
    <section aria-labelledby="company-beta" className="bg-ink px-5 py-16 md:px-10 md:py-[100px] xl:px-20">
      <SectionIntro
        tone="dark"
        align="center"
        size="md"
        eyebrow="Beta · so far"
        title={<span id="company-beta">Early results validate the demand.</span>}
        description="Online sellers want structured, transparent last-mile delivery. These are our beta numbers."
        className="mx-auto max-w-[720px]"
      />

      <dl className="mx-auto mt-12 flex max-w-[1280px] flex-col gap-8 sm:flex-row sm:justify-between md:mt-[60px]">
        {BETA_STATS.map(({ value, label }, index) => (
          <Reveal key={label} delay={revealDelay(index)} className="flex flex-col-reverse">
            <dt className="mt-1 text-body text-white">{label}</dt>
            <dd className="text-[44px] leading-none font-bold tracking-[-0.04em] text-reward md:text-stat">{value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
