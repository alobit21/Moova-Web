import { ArrowRight } from "lucide-react"
import { AutoRail } from "@/components/animation/AutoRail"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { TornEdge } from "../components/TornEdge"
import { SELLER_FEATURES, type SellerFeature } from "../data/features"

/** The rail's first card starts 82px in on the 1440 design, and the cards sit 28px apart. */
const RAIL_INSET_PX = 82
const CARD_GAP_PX = 28

/** "Your shop, your way.": the feature cards rolling by, then the call to download. */
export function SellersFeatures() {
  const railRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="seller-features" className="relative bg-ink pt-[95px] pb-[146px]">
      <div className="mx-auto flex max-w-page flex-wrap items-end justify-between gap-6 px-5 md:px-10 xl:px-20">
        <SectionIntro
          tone="dark"
          eyebrow="Features"
          title={<span id="seller-features">Your shop, your way.</span>}
          description="Everything you need to deliver, follow up and sell again. Drag to explore."
        />
        <Reveal delay={revealDelay(1)}>
          <p className="mr-[18px] mb-[5px] inline-flex items-center gap-0.5 text-body-sm font-medium text-white">
            Drag / scroll <ArrowRight className="size-3.5" aria-hidden />
          </p>
        </Reveal>
      </div>

      <div ref={railRef} className="mt-[75px] origin-[50%_60%]">
        <AutoRail gap={CARD_GAP_PX} paddingLeft={RAIL_INSET_PX}>
          {SELLER_FEATURES.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </AutoRail>
      </div>

      <div className="mx-auto mt-[121px] max-w-page px-5 text-center md:px-10">
        <Reveal>
          <h2 className="text-mobile-h2 font-bold text-white md:text-display-h1">Get started. Download Moova Merchant.</h2>
        </Reveal>
        <Reveal delay={revealDelay(1)} className="mt-6 flex flex-wrap justify-center gap-4">
          <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
          <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
        </Reveal>
      </div>

      <TornEdge className="absolute inset-x-0 bottom-0 h-6 w-full" />
    </section>
  )
}

function FeatureCard({ feature }: { feature: SellerFeature }) {
  const { title, description, screen, screenAlt, tone } = feature

  return (
    // Drawn at its design size from 1440 and scaled down whole on smaller screens
    <article
      className={cn(
        "flex h-[616px] w-[396px] shrink-0 flex-col rounded-[32px] px-8 pt-[41px] pb-10 [zoom:0.78] md:[zoom:0.86] xl:[zoom:0.94] design:[zoom:1]",
        tone
      )}
    >
      <h3 className="text-[56px] leading-[57px] font-bold tracking-[-0.03em] text-ink">{title}</h3>
      <p className="mt-[11px] text-body text-ink">{description}</p>
      {/* The phone runs off the bottom of the card, cut 40px above its edge */}
      <div className="mt-3 flex min-h-0 flex-1 justify-center overflow-hidden">
        <PhoneFrame src={screen} alt={screenAlt} className="h-max" />
      </div>
    </article>
  )
}
