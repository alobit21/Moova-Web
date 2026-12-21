import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SITE_LINKS } from "@/lib/site-links"

/** "Your next customer is watching how you deliver.": the closing call to start. */
export function HomeCta() {
  return (
    <section aria-labelledby="home-cta-title" className="bg-white px-5 pb-16 md:px-10 xl:px-20">
      <div className="mx-auto max-w-page rounded-[32px] border-2 border-ink bg-brand-primary px-6 py-16 text-center shadow-ink-lg sm:px-12 md:py-24">
        <Reveal>
          <p className="inline-flex h-8 items-center rounded-full border-2 border-ink bg-reward px-4 text-body-sm font-semibold text-ink">
            First delivery FREE · WELCOME1
          </p>
        </Reveal>
        <Reveal delay={revealDelay(1)}>
          <h2 id="home-cta-title" className="mx-auto mt-6 max-w-[820px] text-mobile-h2 font-bold text-white md:text-display-h1">
            Your next customer is watching how you deliver.
          </h2>
        </Reveal>
        <Reveal delay={revealDelay(2)}>
          <p className="mt-5 text-body text-white md:text-[18px]">
            Join the shops turning every delivery into proof. Free to start, ready in 2 minutes.
          </p>
        </Reveal>
        <Reveal delay={revealDelay(3)} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <SmartLink
            href={SITE_LINKS.startFree}
            className="inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-8 text-[17px] font-semibold text-brand-primary motion-press"
          >
            Start free <ArrowRight className="size-5" aria-hidden />
          </SmartLink>
          <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
          <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
        </Reveal>
      </div>
    </section>
  )
}
