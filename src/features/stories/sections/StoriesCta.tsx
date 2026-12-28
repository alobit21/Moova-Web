import { ArrowRight } from "lucide-react"
import createDelivery from "@/assets/images/moova pngs/Create delivery.png"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { SmartLink } from "@/components/brand/SmartLink"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { STORY_SECTIONS } from "../data/content"

/** "Your business has a story.": the closing call to start selling with Moova. */
export function StoriesCta() {
  const phoneRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id={STORY_SECTIONS.join} aria-labelledby="stories-cta-title" className="overflow-hidden bg-white px-5 pb-20 md:px-10 md:pb-[120px] xl:px-20">
      <div className="mx-auto grid max-w-[1280px] gap-6 lg:grid-cols-[minmax(0,738fr)_minmax(0,520fr)]">
        <Reveal className="flex flex-col items-start justify-center rounded-[32px] border-2 border-ink bg-brand-primary px-6 py-12 shadow-ink-lg md:rounded-[40px] md:px-14">
          <p className="text-eyebrow font-bold text-surface-merchant-strong uppercase">Become a Moova seller</p>
          <h2 id="stories-cta-title" className="mt-6 max-w-[540px] text-mobile-h2 font-bold text-white md:text-heading-h2 design:text-[52px]">
            Your business has a story. Let’s make the next chapter better.
          </h2>
          <p className="mt-6 max-w-[620px] text-body text-surface-merchant-strong md:text-body-lg">
            Whether you’re managing deliveries, serving customers online, or building relationships that drive repeat
            purchases, Moova helps you do it with less stress.
          </p>
          <SmartLink
            href="/sellers"
            className="mt-7 inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-label font-semibold text-brand-primary motion-press"
          >
            Start growing with Moova <ArrowRight className="size-5" aria-hidden />
          </SmartLink>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
            <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
          </div>
        </Reveal>

        <div ref={phoneRef} className="origin-[50%_60%]">
          <Reveal delay={revealDelay(1)} className="h-[460px] overflow-hidden rounded-[32px] border-2 border-ink bg-surface-merchant-strong shadow-ink-lg md:rounded-[40px] lg:h-[634px]">
            <PhoneFrame src={createDelivery} alt="Creating a delivery in the Moova Merchant app" className="mx-auto mt-[72px] rotate-4" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
