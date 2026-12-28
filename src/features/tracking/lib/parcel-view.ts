import { PARCEL_STAGES, type Parcel, type ParcelStage } from "./parcel"

export type TimelineState = "done" | "current" | "next"
export type StatusTone = "active" | "done" | "stopped"

/** What the tracking card shows, from a live parcel or the design's example. */
export interface ParcelView {
  number: string
  status: { label: string; tone: StatusTone }
  from: string
  to: string
  timeline: { title: string; detail?: string; state: TimelineState }[]
  rider?: { name: string; detail: string; phone?: string }
}

const time = (date?: Date) =>
  date?.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false })

/** The first part of an address: the place, not the whole line. */
const place = (address?: string) => address?.split(",")[0].trim() || undefined

const join = (...parts: (string | number | undefined)[]) => parts.filter(Boolean).join(" · ")

/**
 * Moments reached are done; "On the way" is the one that lasts, so it shows as current while the
 * rider rides, as in the design.
 */
function stateOf(index: ParcelStage, stage: ParcelStage, cancelled: boolean): TimelineState {
  if (index === 3 && stage === 3 && !cancelled) return "current"
  return index <= stage ? "done" : "next"
}

/** Reads a live parcel the way the design's tracking card shows its example. */
export function describeParcel(parcel: Parcel): ParcelView {
  const { stage, rider, times, etaMinutes } = parcel
  const delivered = stage === 4
  const eta = etaMinutes ? `~${etaMinutes} min` : undefined

  const details: Record<ParcelStage, string | undefined> = {
    0: join(time(times[0]), parcel.shop),
    1: rider ? join(time(times[1]), rider.name, rider.plate) : undefined,
    2: join(time(times[2]), place(parcel.pickup.address)),
    3: stage === 3 && eta ? `Arriving in ${eta}` : undefined,
    4: delivered ? join(time(times[4]), place(parcel.dropoff.address)) : place(parcel.dropoff.address),
  }

  return {
    number: parcel.number,
    status: parcel.cancelled
      ? { label: "Cancelled", tone: "stopped" }
      : delivered
        ? { label: "Delivered", tone: "done" }
        : { label: join(PARCEL_STAGES[stage], stage === 3 ? eta : undefined), tone: "active" },
    from: [...new Set([parcel.shop, place(parcel.pickup.address)])].filter(Boolean).join(", ") || "Pickup",
    to: place(parcel.dropoff.address) ?? "Drop-off",
    timeline: PARCEL_STAGES.map((title, index) => ({
      title,
      detail: index <= stage || index === 4 ? details[index as ParcelStage] : undefined,
      state: stateOf(index as ParcelStage, stage, parcel.cancelled),
    })),
    rider: rider && {
      name: rider.name,
      detail: join(rider.vehicle, rider.plate, rider.rating ? `★ ${rider.rating}` : undefined),
      phone: rider.phone,
    },
  }
}
