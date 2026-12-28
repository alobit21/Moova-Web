import { useEffect, useMemo, useRef } from "react"
import { Link2, MessageSquare, Phone } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { CopyLinkButton } from "../components/CopyLinkButton"
import { ExampleMap } from "../components/ExampleMap"
import { ParcelCard } from "../components/ParcelCard"
import { TrackingMap } from "../components/TrackingMap"
import { EXAMPLE_PARCEL } from "../data/example"
import type { Parcel } from "../lib/parcel"
import { describeParcel } from "../lib/parcel-view"
import { trackingPath } from "../lib/tracking-link"

const telephone = (number?: string) => (number ? `tel:${number}` : undefined)

/**
 * "Every step of the journey, on one screen.": the design's example until a parcel is tracked, then
 * that parcel, live. It comes into view when the parcel is first found.
 */
export function TrackingLive({ parcel }: { parcel: Parcel | null }) {
  const sectionRef = useRef<HTMLElement>(null)
  const mapRef = useScrollZoom<HTMLDivElement>()
  const view = useMemo(() => (parcel ? describeParcel(parcel) : EXAMPLE_PARCEL), [parcel])
  const number = parcel?.number

  // Scrolls once per parcel, not on every live update
  useEffect(() => {
    if (number) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [number])

  return (
    <section ref={sectionRef} aria-labelledby="tracking-live-title" className="-scroll-mt-16 bg-white px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto max-w-[1200px]">
        <SectionIntro
          eyebrow="Your parcel, live"
          title={<span id="tracking-live-title">Every step of the journey, on one screen.</span>}
          description={
            parcel
              ? undefined
              : "This is what a buyer sees after tapping Track: the status, the route, the rider and the shop, updated as the parcel moves."
          }
          className="max-w-[760px]"
        />

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 md:mt-14 lg:grid-cols-2 lg:gap-10" aria-live={parcel ? "polite" : undefined}>
          <Reveal>
            <ParcelCard parcel={view} example={!parcel} className="h-full rounded-[28px] px-5 sm:px-7 xl:[zoom:1.15]" />
          </Reveal>
          <div ref={mapRef} className="origin-[50%_60%]">
            <Reveal delay={revealDelay(1)} className="h-full">
              {parcel ? (
                <div className="h-[360px] overflow-hidden rounded-[32px] border-2 border-ink shadow-ink lg:h-full lg:min-h-[480px]">
                  <TrackingMap
                    pickup={parcel.pickup.coordinates}
                    dropoff={parcel.dropoff.coordinates}
                    pickupLabel={parcel.pickup.address ?? "Pickup"}
                    dropoffLabel={parcel.dropoff.address ?? "Drop-off"}
                    driverLocation={parcel.riderLocation}
                  />
                </div>
              ) : (
                <ExampleMap />
              )}
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          {/* A live parcel offers only the calls it has a number for; the example's lead nowhere */}
          {(!parcel || parcel.rider?.phone) && (
            <PillButton href={telephone(parcel?.rider?.phone)} variant="secondary" size="md">
              Call rider <Phone className="size-5" aria-hidden />
            </PillButton>
          )}
          {(!parcel || parcel.shopPhone) && (
            <PillButton href={telephone(parcel?.shopPhone)} variant="secondary" size="md">
              Call the shop <Phone className="size-5" aria-hidden />
            </PillButton>
          )}
          {parcel ? (
            <CopyLinkButton path={trackingPath(parcel.number)} />
          ) : (
            <PillButton href={undefined} variant="secondary" size="md">
              Copy tracking link <Link2 className="size-5 -rotate-45" aria-hidden />
            </PillButton>
          )}
          <PillButton href={SITE_LINKS.contact} variant="secondary" size="md">
            Get help <MessageSquare className="size-5" aria-hidden />
          </PillButton>
        </Reveal>
      </div>
    </section>
  )
}
