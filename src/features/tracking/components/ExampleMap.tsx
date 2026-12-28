import { MapPin, Minus, Package, Plus } from "lucide-react"
import evBike from "@/assets/images/driver/EV Bike.png"
import { useFitScale } from "@/hooks/useFitScale"
import { StatusPill } from "./StatusPill"

/** The map is drawn at this size, and shrinks as a whole to fit narrower screens. */
const MAP = { width: 596, height: 540 } as const

const PLACE_NAME = "absolute text-label-sm font-medium text-ink-muted"
const PIN = "absolute grid size-12 place-items-center rounded-full border-2 border-ink text-ink shadow-ink"
const ZOOM_BUTTON = "grid size-11 place-items-center rounded-full border-2 border-ink bg-white text-ink"

/** The example parcel on a drawn map of Dar es Salaam: from the shop in Kariakoo, by rider, to Goba. */
export function ExampleMap() {
  const [ref, fit] = useFitScale<HTMLDivElement>(MAP.width)

  return (
    <div ref={ref} className="mx-auto max-w-[600px] overflow-hidden rounded-[32px] border-2 border-ink bg-surface-merchant shadow-ink">
      <div
        role="img"
        aria-label="Map: the rider is about 12 minutes away, between Mwanga_Shop in Kariakoo and Goba Njia Nne"
        className="relative mx-auto"
        style={{ zoom: fit, width: MAP.width, height: MAP.height }}
      >
        <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} className="absolute inset-0 size-full" aria-hidden>
          <rect x="488" width="108" height="540" fill="var(--color-surface-merchant-strong)" />
          <rect x="38" y="40" width="150" height="108" rx="20" fill="var(--color-surface-buyer)" />
          <rect x="346" y="392" width="152" height="108" rx="20" fill="var(--color-surface-buyer)" />
          <g stroke="white" fill="none">
            <path d="M157 0V540M337 0V540M0 127H596M0 343H596" strokeWidth="17" />
            <path d="M-10 251L606 405" strokeWidth="21" />
          </g>
          <path d="M157 343V242L337 183V127" fill="none" stroke="var(--color-action)" strokeWidth="5" strokeDasharray="14 9" />
        </svg>

        <span className={PLACE_NAME} style={{ left: 174, top: 145 }}>Kawawa Rd</span>
        <span className={PLACE_NAME} style={{ left: 58, top: 360 }}>Kariakoo</span>
        <span className={PLACE_NAME} style={{ left: 354, top: 336 }}>Bagamoyo Rd</span>
        <span className={PLACE_NAME} style={{ left: 468, top: 278, rotate: "-14deg" }}>Morogoro Rd</span>
        <span className={PLACE_NAME} style={{ left: 468, top: 218, rotate: "-90deg" }}>Indian Ocean</span>

        <StatusPill tone="energy" className="absolute" style={{ left: 22, top: 22 }}>Live · updated 10:05</StatusPill>
        <StatusPill tone="plain" className="absolute" style={{ right: 294, top: 113 }}>Drop-off · Goba Njia Nne</StatusPill>
        <span className={`${PIN} bg-reward`} style={{ left: 313, top: 103 }}>
          <MapPin className="size-5" />
        </span>
        <span className={`${PIN} bg-white`} style={{ left: 133, top: 319 }}>
          <Package className="size-5" />
        </span>
        <StatusPill tone="plain" className="absolute" style={{ left: 117, top: 377 }}>Pickup · Mwanga_Shop, Kariakoo</StatusPill>

        <img src={evBike} alt="" className="absolute" style={{ left: 204, top: 155, width: 130 }} draggable={false} />
        <StatusPill tone="reward" className="absolute rotate-3" style={{ left: 203, top: 262 }}>Salvatory · ~12 min away</StatusPill>

        <div className="absolute right-[22px] bottom-[22px] grid gap-2.5">
          <span className={ZOOM_BUTTON}><Plus className="size-4" /></span>
          <span className={ZOOM_BUTTON}><Minus className="size-4" /></span>
        </div>
      </div>
    </div>
  )
}
