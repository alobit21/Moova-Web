import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SITE_LINKS } from "@/lib/site-links"
import dashboard from "@/assets/images/moova pngs/Dashboard.png"

/** The dashboard screen is drawn 223px wide here. */
const SCREEN_WIDTH = 223

/** "Grow your business now.": the closing call to download, over the seller's dashboard. */
export function SellersCta() {
  return (
    <section aria-labelledby="seller-cta" className="bg-white px-5 pb-[67px] md:px-10 xl:px-20">
      <div className="mx-auto grid max-w-[1280px] items-start gap-10 overflow-hidden rounded-[40px] border-2 border-ink bg-brand-primary px-8 py-12 shadow-ink-panel md:pl-16 lg:h-[600px] lg:grid-cols-[minmax(0,1fr)_auto] lg:py-0 lg:pr-[64px]">
        <div className="lg:pt-[160px]">
          <Reveal>
            <p className="inline-flex h-8 items-center rounded-full border-2 border-ink bg-reward px-4 text-body-sm font-semibold text-ink">
              First delivery FREE · WELCOME1
            </p>
          </Reveal>
          <Reveal delay={revealDelay(1)}>
            <h2 id="seller-cta" className="mt-[23px] text-mobile-h2 font-bold text-white md:text-display-h1">
              Grow your business now.
            </h2>
          </Reveal>
          <Reveal delay={revealDelay(2)}>
            <p className="mt-[23px] text-body-lg text-white">Download Moova Merchant and send your first delivery today.</p>
          </Reveal>
          <Reveal delay={revealDelay(3)} className="mt-[23px] flex flex-wrap gap-4">
            <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
            <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
          </Reveal>
        </div>

        {/* Drawn at its design size from 1440; smaller laptops get a slightly smaller phone */}
        <Reveal delay={revealDelay(1)} className="justify-self-center lg:justify-self-auto lg:pt-12 lg:[zoom:0.86] xl:[zoom:0.94] design:[zoom:1]">
          <PhoneFrame src={dashboard} alt="The Moova Merchant dashboard with today's deliveries" width={SCREEN_WIDTH} />
        </Reveal>
      </div>
    </section>
  )
}
