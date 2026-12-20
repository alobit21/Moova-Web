import { Star } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"

/** A customer's words on an audience page. */
export interface Testimonial {
  quote: string
  name: string
  initials: string
  role: string
}

interface TestimonialsSectionProps {
  /** Id of the heading, which names the section */
  id: string
  eyebrow: string
  title: string
  description?: string
  items: Testimonial[]
  /** Tailwind background class of the cards */
  cardTone: string
  /** Overrides for the heading (see SectionIntro) */
  titleClassName?: string
}

const STARS = 5

/** Three five-star quotes on cream, under a centred intro. */
export function TestimonialsSection({
  id,
  eyebrow,
  title,
  description,
  items,
  cardTone,
  titleClassName,
}: TestimonialsSectionProps) {
  return (
    <section aria-labelledby={id} className="bg-cream px-5 pt-[118px] pb-[120px] md:px-10 xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          align="center"
          eyebrow={eyebrow}
          title={<span id={id}>{title}</span>}
          description={description}
          titleClassName={titleClassName}
        />

        <ul className="mt-[63px] grid gap-6 md:grid-cols-3">
          {items.map(({ quote, name, initials, role }, index) => (
            <Reveal as="li" key={name} delay={revealDelay(index)}>
              <figure className={cn("h-full rounded-[24px] border-2 border-ink px-8 pt-[33px] pb-[32px] motion-lift", cardTone)}>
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
