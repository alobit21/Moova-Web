import { Star } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SELLER_TESTIMONIALS } from "../data/content"

const STARS = 5

/** "Sellers who deliver with proof.": three sellers in their own words. */
export function SellersTestimonials() {
  return (
    <section aria-labelledby="seller-testimonials" className="bg-cream px-5 pt-[118px] pb-[120px] md:px-10 xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          align="center"
          eyebrow="What sellers say"
          title={<span id="seller-testimonials">Sellers who deliver with proof.</span>}
        />

        <ul className="mt-[63px] grid gap-6 md:grid-cols-3">
          {SELLER_TESTIMONIALS.map(({ quote, name, initials, role }, index) => (
            <Reveal as="li" key={name} delay={revealDelay(index)}>
              <figure className="h-full rounded-[24px] border-2 border-ink bg-surface-merchant px-8 pt-[33px] pb-[32px] motion-lift">
                <div className="flex gap-1" role="img" aria-label={`${STARS} out of ${STARS} stars`}>
                  {Array.from({ length: STARS }, (_, star) => (
                    <Star key={star} className="size-[18px] fill-reward text-ink" strokeWidth={1.5} aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-[23px] text-body-lg text-ink">"{quote}"</blockquote>
                <figcaption className="mt-[22px] flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-body-sm font-bold text-white" aria-hidden>
                    {initials}
                  </span>
                  <span>
                    <span className="block text-[18px] leading-6 font-bold text-ink">{name}</span>
                    <span className="block text-body text-ink-muted">{role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
