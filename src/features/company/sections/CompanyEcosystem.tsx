import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { ECOSYSTEM } from "../data/content"

/** "More than a delivery app.": the products that make up Moova. */
export function CompanyEcosystem() {
  return (
    <section aria-labelledby="company-ecosystem" className="bg-surface-merchant px-5 py-16 md:px-10 md:py-[110px] xl:px-20">
      <SectionIntro
        align="center"
        size="md"
        eyebrow="One ecosystem"
        title={<span id="company-ecosystem">More than a delivery app.</span>}
        description="Operational infrastructure, digital business identity, customer intelligence and trust for small businesses."
        className="mx-auto max-w-[760px]"
      />

      <ul className="mx-auto mt-12 grid max-w-[1280px] gap-5 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-6">
        {ECOSYSTEM.map(({ icon: Icon, name, description, tone }, index) => (
          <Reveal as="li" key={name} delay={revealDelay(index)}>
            <article className={cn("h-full rounded-[24px] border-2 border-ink px-6 pt-6 pb-8 motion-lift md:px-8 md:pt-8", tone)}>
              <span className="grid size-12 place-items-center rounded-[12px] border-2 border-ink bg-white text-ink" aria-hidden>
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-heading-h4 font-semibold tracking-[-0.01em] text-ink">{name}</h3>
              <p className="mt-3 text-body text-ink-soft">{description}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
