import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { TRAITS } from "../data/content"

/** "Who we're looking for": the six traits Moova hires for, whatever the role. */
export function CareersTraits() {
  return (
    <section aria-labelledby="careers-traits" className="bg-white px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          eyebrow="Who we're looking for"
          title={<span id="careers-traits">People who care about the person on the other side of the delivery.</span>}
          description="Titles matter less than how you work. These are the traits we hire for in every role."
          titleClassName="max-w-[680px]"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {TRAITS.map(({ icon: Icon, title, text, tone }, index) => (
            <Reveal as="li" key={title} delay={revealDelay(index % 3)}>
              <article className={cn("h-full rounded-[24px] border-2 border-ink p-6 motion-lift md:p-8", tone)}>
                <span className="grid size-12 place-items-center rounded-[12px] border-2 border-ink bg-white text-ink" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-heading-h4 font-bold text-ink">{title}</h3>
                <p className="mt-3 text-body-sm text-ink-soft">{text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
