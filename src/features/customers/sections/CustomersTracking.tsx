import { useEffect, useMemo, useRef } from "react"
import { ParcelCard } from "../components/ParcelCard"
import { TrackingMap } from "../components/TrackingMap"
import type { Parcel } from "../lib/parcel"
import { describeParcel } from "../lib/parcel-view"

/**
 * The parcel being tracked, right under the hero: the tracking card, live, beside the map with the
 * route and the rider moving on it. It comes into view when the parcel is first found.
 */
export function CustomersTracking({ parcel }: { parcel: Parcel }) {
  const sectionRef = useRef<HTMLElement>(null)
  const view = useMemo(() => describeParcel(parcel), [parcel])

  // Scrolls once per parcel, not on every live update
  useEffect(() => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [parcel.number])

  return (
    <section
      ref={sectionRef}
      aria-label={`Parcel ${parcel.number}`}
      aria-live="polite"
      className="scroll-mt-24 bg-white px-5 py-16 md:px-10 md:py-20 xl:px-20"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[464px_minmax(0,1fr)] lg:gap-8">
        <ParcelCard parcel={view} />
        <div className="h-[360px] overflow-hidden rounded-[24px] border-2 border-ink shadow-ink lg:h-auto lg:min-h-[480px]">
          <TrackingMap
            pickup={parcel.pickup.coordinates}
            dropoff={parcel.dropoff.coordinates}
            pickupLabel={parcel.pickup.address ?? "Pickup"}
            dropoffLabel={parcel.dropoff.address ?? "Drop-off"}
            driverLocation={parcel.riderLocation}
          />
        </div>
      </div>
    </section>
  )
}
