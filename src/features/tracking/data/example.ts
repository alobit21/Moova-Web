import { EXAMPLE_NUMBER } from "@/components/brand/sms-messages"
import type { ParcelView } from "../lib/parcel-view"

/** The design's example parcel, as the live tracking card shows a real one. */
export const EXAMPLE_PARCEL: ParcelView = {
  number: EXAMPLE_NUMBER,
  status: { label: "On the way · ~12 min", tone: "active" },
  from: "Mwanga_Shop, Kariakoo",
  to: "Goba Njia Nne",
  timeline: [
    { title: "Order created", detail: "09:30 · Mwanga_Shop", state: "done" },
    { title: "Driver assigned", detail: "09:34 · Salvatory Y. · MC 124", state: "done" },
    { title: "Picked up", detail: "09:52 · Kariakoo", state: "done" },
    { title: "On the way", detail: "Arriving in ~12 min", state: "current" },
    { title: "Delivered", detail: "Goba Njia Nne", state: "next" },
  ],
  rider: { name: "Salvatory Y.", detail: "Boda · MC 124 · ★ 4.9" },
}

/** The same parcel once it has arrived. */
export const EXAMPLE_DELIVERED: ParcelView = {
  ...EXAMPLE_PARCEL,
  status: { label: "Delivered · 10:21", tone: "done" },
  timeline: EXAMPLE_PARCEL.timeline.map((moment) => ({
    ...moment,
    detail: moment.title === "On the way" ? "10:05" : moment.detail,
    state: "done",
  })),
}
