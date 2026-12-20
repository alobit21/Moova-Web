import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { BUYER_PERKS } from "../data/content"

/** "No guessing. No chasing. No surprises.": what a buyer gets when the shop delivers with Moova. */
export function CustomersPerks() {
  return (
    <section aria-labelledby="perks-title" className="bg-white px-5 py-16 md:px-10 md:py-24 xl:px-20">
      <SectionIntro
        align="center"
        size="md"
        eyebrow="Peace of mind, built in"
        title={<span id="perks-title">No guessing. No chasing. No surprises.</span>}
        description="When a shop delivers with Moova, this is what you get."
      />

      <ul className="mx-auto mt-12 grid max-w-page gap-5 md:mt-14 sm:grid-cols-2 xl:grid-cols-4">
        {BUYER_PERKS.map(({ icon: Icon, title, description, tone }, i) => (
          <Reveal as="li" key={title} delay={revealDelay(i)}>
            <article className={cn("h-full rounded-[22px] border-2 border-ink p-6 motion-lift xl:p-7", tone)}>
              <span className="grid size-12 place-items-center rounded-[12px] border-2 border-ink bg-white text-ink" aria-hidden>
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-[20px] leading-[26px] font-bold tracking-[-0.01em] text-ink">{title}</h3>
              <p className="mt-2 text-body-sm leading-[22px] text-ink-soft md:text-[15px]">{description}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
