import { Check } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { EvCostPanel } from "@/components/sections/EvCostPanel"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { EV_POINTS } from "../data/content"

/** "Why we ride electric.": the EV bike as a business decision, with what it costs to run. */
export function CompanyEv() {
  const textRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="company-ev" className="overflow-hidden bg-surface-buyer px-5 py-16 md:px-10 md:py-[118px] xl:px-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_560px] lg:gap-10">
        <div ref={textRef}>
          <SectionIntro
            size="md"
            eyebrow="A key decision"
            title={<span id="company-ev">Why we ride electric.</span>}
            description="Moving from fuel motorcycles to EV bikes is not only about sustainability. It is how we build strong unit economics and scalable logistics infrastructure for Africa."
          />
          <ul className="mt-7 space-y-4">
            {EV_POINTS.map((point, index) => (
              <Reveal as="li" key={point} delay={revealDelay(index + 1)} className="flex items-center gap-3 text-body text-ink md:text-[18px]">
                <Check className="size-5 shrink-0 text-trust-strong" aria-hidden />
                {point}
              </Reveal>
            ))}
          </ul>
        </div>

        <EvCostPanel />
      </div>
    </section>
  )
}
