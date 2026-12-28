import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { SmartLink } from "@/components/brand/SmartLink"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { ParcelCard } from "../components/ParcelCard"
import { EXAMPLE_DELIVERED } from "../data/example"

/** "Sell online? Give every buyer this view.": the closing call, for the shops that send the parcels. */
export function TrackingSellers() {
  const cardRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="tracking-sellers-title" className="bg-white px-5 pb-20 md:px-10 md:pb-[110px] xl:px-20">
      <Reveal className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 overflow-hidden rounded-[32px] border-2 border-ink bg-brand-primary px-6 pt-12 shadow-ink-lg md:rounded-[40px] md:px-[70px] lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:pt-0">
          <div className="self-center lg:py-[70px]">
            <p className="text-eyebrow font-bold text-reward uppercase">For online sellers</p>
            <h2 id="tracking-sellers-title" className="mt-3 max-w-[560px] text-mobile-h2 font-bold text-white md:text-heading-h2">
              Sell online? Give every buyer this view.
            </h2>
            <p className="mt-5 max-w-[540px] text-body text-surface-merchant-strong md:text-body-lg">
              Create a delivery in Moova and your buyer gets live tracking and SMS updates, with your shop’s name on every
              message.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <SmartLink
                href={SITE_LINKS.startFree}
                className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-label font-semibold text-brand-primary motion-press"
              >
                Start free <ArrowRight className="size-5" aria-hidden />
              </SmartLink>
              <div className="flex flex-wrap gap-3.5 [zoom:0.8]">
                <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
                <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
              </div>
            </div>
          </div>

          {/* The panel's edge cuts the card off, as in the design */}
          <div ref={cardRef} className="h-[320px] origin-[50%_60%] lg:h-0 lg:pt-[76px]">
            <ParcelCard parcel={EXAMPLE_DELIVERED} example className="px-5 sm:rotate-5 sm:px-7" />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
