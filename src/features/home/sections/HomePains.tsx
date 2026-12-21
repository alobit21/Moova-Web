import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SELLER_PAINS } from "../data/content"
import { MOMENTS_ID } from "./HomeMoments"

/** "The first sale is marketing. The second sale is delivery.": a seller's day without Moova, as notifications. */
export function HomePains() {
  return (
    <section aria-labelledby="pains-title" className="bg-ink px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto grid max-w-page items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <SectionIntro
          tone="dark"
          eyebrow="The seller's day without Moova"
          title={<span id="pains-title">The first sale is marketing. The second sale is delivery.</span>}
          description="Your buyer just paid a stranger on Instagram. What happens in the next hour decides whether they ever buy again."
        />

        <div>
          <ul className="flex flex-col gap-3">
            {SELLER_PAINS.map(({ icon: Icon, title, time, text }, index) => (
              <Reveal as="li" key={title} delay={revealDelay(index)}>
                <article className="flex gap-4 rounded-[16px] bg-white px-4 py-4 motion-lift sm:px-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-feed-pink text-ink" aria-hidden>
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <header className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[17px] font-bold text-ink">{title}</h3>
                      <time className="text-label-sm text-ink-muted">{time}</time>
                    </header>
                    <p className="mt-1 text-body-sm text-ink-soft">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={revealDelay(SELLER_PAINS.length)} className="mt-4">
            <SmartLink
              href={`#${MOMENTS_ID}`}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-label font-semibold text-brand-primary motion-press"
            >
              See how Moova fixes it <ArrowRight className="size-5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
