import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { useTextFill } from "@/hooks/useTextFill"
import { FOUNDER_STORY, SALVATORY } from "../data/content"

/** Founder's story: why Moova started, told by Salvatory next to his portrait. */
export function CompanyStory() {
  const quoteRef = useTextFill<HTMLHeadingElement>()

  return (
    <section id="story" aria-labelledby="founder-story" className="bg-white px-5 py-16 md:px-10 md:py-[110px] xl:px-20">
      <Reveal>
        <article className="mx-auto grid max-w-[1280px] overflow-hidden rounded-[32px] border-2 border-ink bg-white shadow-ink-lg lg:grid-cols-[420px_minmax(0,1fr)]">
          <div className="bg-brand-primary px-6 pt-10 pb-10 sm:px-10 lg:pt-[42px] lg:pb-[60px]">
            <p className="inline-flex h-8 items-center rounded-full border-2 border-ink bg-reward px-4 text-label-sm font-semibold text-ink">
              Founder&apos;s story
            </p>
            <img
              src={SALVATORY.photo}
              alt={`${SALVATORY.name}, ${SALVATORY.role}`}
              className="mt-6 aspect-square w-full max-w-[340px] rounded-[28px] border-2 border-ink object-cover object-top"
            />
            <p className="mt-5 text-heading-h4 font-semibold text-white">{SALVATORY.name}</p>
            <p className="mt-0.5 text-eyebrow font-bold text-reward uppercase">{SALVATORY.role}</p>
          </div>

          <div className="px-6 py-10 sm:px-10 lg:pt-[48px] lg:pr-12 lg:pb-12 lg:pl-11">
            <h2
              id="founder-story"
              ref={quoteRef}
              className="text-fill text-[24px] leading-[1.2] font-bold tracking-[-0.02em] text-brand-primary md:text-heading-h3"
            >
              {FOUNDER_STORY.quote}
            </h2>
            {FOUNDER_STORY.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={revealDelay(index + 1)}>
                <p className="mt-5 text-body text-ink-soft md:text-[18px] md:leading-[1.6]">{paragraph}</p>
              </Reveal>
            ))}
            <p className="mt-5 text-body-sm font-medium text-ink-muted">{FOUNDER_STORY.place}</p>
          </div>
        </article>
      </Reveal>
    </section>
  )
}
