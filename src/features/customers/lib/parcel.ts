/*
 * The parcel a buyer tracks, read from the Moova API's tracking payloads (the REST lookup and the
 * WebSocket updates). The parsing rules come from the previous tracking page.
 */

/** The query parameter a tracking link carries its number in (?orderNumber=MOV-…), as the old page used. */
export const TRACKING_NUMBER_PARAM = "orderNumber"

export type LatLng = [number, number]

/** The five moments of a delivery, in order, as the tracking card lists them. */
export const PARCEL_STAGES = ["Order created", "Driver assigned", "Picked up", "On the way", "Delivered"] as const
export type ParcelStage = 0 | 1 | 2 | 3 | 4

export interface ParcelRider {
  name: string
  phone?: string
  vehicle?: string
  plate?: string
  rating?: number
}

export interface Parcel {
  number: string
  /** The API's status, as sent */
  status: string
  /** The last moment reached */
  stage: ParcelStage
  cancelled: boolean
  etaMinutes?: number
  shop?: string
  shopPhone?: string
  pickup: { address?: string; coordinates: LatLng }
  dropoff: { address?: string; coordinates: LatLng }
  rider?: ParcelRider
  riderLocation?: LatLng
  /** When each moment happened, where the API says */
  times: Partial<Record<ParcelStage, Date>>
}

/** Dar es Salaam, where the map starts before the API gives the parcel's own places. */
const DEFAULT_PICKUP: LatLng = [-6.7712, 39.239]
const DEFAULT_DROPOFF: LatLng = [-6.745, 39.284]

/** The API's statuses, as the Moova Merchant and Driver apps read them, mapped to the card's moments. */
const STATUS_STAGE: Record<string, ParcelStage> = {
  pending: 0,
  created: 0,
  confirmed: 0,
  assignment_requested: 0,
  driver_assigned: 1,
  rider_assigned: 1,
  driver_confirmed: 1,
  pickup_pending: 1,
  picked_up: 2,
  in_transit: 3,
  delivered: 4,
}

/* The payloads are the API's JSON: read defensively, field by field. */
type Payload = any

export function emptyParcel(number: string): Parcel {
  return {
    number,
    status: "",
    stage: 0,
    cancelled: false,
    pickup: { coordinates: DEFAULT_PICKUP },
    dropoff: { coordinates: DEFAULT_DROPOFF },
    times: {},
  }
}

/** Merges a status payload (the REST lookup, or an initial or changed status over the socket) into the parcel. */
export function applyStatus(parcel: Parcel, data: Payload): Parcel {
  const status = String(data.new_status ?? data.status ?? parcel.status)
  const rider = parseRider(data) ?? parcel.rider
  const times = { ...parcel.times, ...parseTimes(data) }

  return {
    ...parcel,
    status,
    stage: parseStage(status, Boolean(rider), times, parcel.stage),
    cancelled: status.toLowerCase() === "cancelled",
    etaMinutes: parseEtaMinutes(data) ?? parcel.etaMinutes,
    shop: parseShopName(data) ?? parcel.shop,
    shopPhone: data.shop_phone ?? parcel.shopPhone,
    pickup: {
      address: data.pickup_address ?? parcel.pickup.address,
      coordinates: parseLatLng(data.pickup_latitude, data.pickup_longitude) ?? parcel.pickup.coordinates,
    },
    dropoff: {
      address: data.delivery_address ?? parcel.dropoff.address,
      coordinates: parseLatLng(data.delivery_latitude, data.delivery_longitude) ?? parcel.dropoff.coordinates,
    },
    rider,
    riderLocation: parseRiderLocation(data) ?? parcel.riderLocation,
    times,
  }
}

/** A rider was assigned: their details, and the stage moves on if it had not yet. */
export function applyRider(parcel: Parcel, data: Payload): Parcel {
  const rider = parseRider(data)
  if (!rider) return parcel
  return {
    ...parcel,
    rider,
    stage: parseStage(parcel.status, true, parcel.times, parcel.stage),
    riderLocation: parseRiderLocation(data) ?? parcel.riderLocation,
  }
}

export function applyRiderLocation(parcel: Parcel, latitude: unknown, longitude: unknown): Parcel {
  const location = parseLatLng(latitude, longitude)
  return location ? { ...parcel, riderLocation: location } : parcel
}

/** Whether a payload is the parcel itself (the REST lookup answers with an error object otherwise). */
export function isParcelPayload(data: Payload): boolean {
  return Boolean(data?.order_number)
}

function parseStage(
  status: string,
  hasRider: boolean,
  times: Parcel["times"],
  previous: ParcelStage
): ParcelStage {
  const fromStatus = STATUS_STAGE[status.toLowerCase()] ?? 0
  const fromTimes = times[4] ? 4 : times[2] ? 2 : times[1] ? 1 : 0
  const fromRider = hasRider ? 1 : 0
  // Updates can arrive out of order: a parcel never moves back
  return Math.max(fromStatus, fromTimes, fromRider, previous) as ParcelStage
}

function parseTimes(data: Payload): Parcel["times"] {
  const times: Parcel["times"] = {}
  const read = (stage: ParcelStage, value: unknown) => {
    if (!value) return
    const date = new Date(String(value))
    if (!Number.isNaN(date.getTime())) times[stage] = date
  }
  read(0, data.created_at)
  read(1, data.driver_assigned_at)
  read(2, data.picked_up_at)
  read(4, data.delivered_at)
  return times
}

function parseLatLng(latitude: unknown, longitude: unknown): LatLng | undefined {
  if (latitude == null || longitude == null) return undefined
  const lat = Number(latitude)
  const lng = Number(longitude)
  return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : undefined
}

function parseRider(data: Payload): ParcelRider | undefined {
  if (!data) return undefined
  const raw =
    data.assigned_driver && typeof data.assigned_driver === "object"
      ? data.assigned_driver
      : data.driver ||
        data.driver_info ||
        (data.assigned_driver_name
          ? { full_name: data.assigned_driver_name, phone_number: data.assigned_driver_phone }
          : null)
  if (!raw) return undefined

  const name = raw.full_name || raw.name || raw.username || raw.first_name || ""
  const phone = raw.phone_number || raw.phone
  const plate = raw.license_plate || raw.plate_number || raw.plate
  if (!name && !phone && !plate) return undefined

  return {
    name: name || "Your rider",
    phone,
    vehicle: raw.vehicle,
    plate,
    rating: typeof raw.rating === "number" ? raw.rating : undefined,
  }
}

function parseRiderLocation(data: Payload): LatLng | undefined {
  const raw = data?.assigned_driver ?? data?.driver ?? data?.driver_info
  return (
    parseLatLng(raw?.latitude, raw?.longitude) ?? parseLatLng(data?.driver_latitude, data?.driver_longitude)
  )
}

function parseEtaMinutes(data: Payload): number | undefined {
  if (typeof data?.remaining_time === "string") {
    const minutes = data.remaining_time.match(/(\d+)\s*min/i)
    if (minutes) return parseInt(minutes[1], 10)
    const hours = data.remaining_time.match(/(\d+)\s*hour/i)
    if (hours) return parseInt(hours[1], 10) * 60
  }
  const estimate = data?.pricing?.estimated_delivery_time || data?.estimated_delivery_time
  if (estimate) {
    const minutes = (new Date(estimate).getTime() - Date.now()) / 60000
    if (minutes > 0) return Math.round(minutes)
  }
  return undefined
}

/** "Moova Merchant" is the app's default name, not the shop's. */
const isPlaceholderName = (name: string) => /^(moova\s*)?merchant$/i.test(name)

function parseShopName(data: Payload): string | undefined {
  if (!data) return undefined

  const candidates = [
    data.created_by,
    data.business_name,
    data.shop_name,
    data.merchant_name,
    data.store_name,
    data.shop,
    data.merchant,
    data.sme,
    data.created_by_sme_name,
    data.created_by_sme_info,
    data.created_by_sme,
  ]

  for (const item of candidates) {
    if (!item) continue
    const name =
      typeof item === "string"
        ? item
        : item.business_name ||
          item.shop_name ||
          item.name ||
          item.full_name ||
          item.sme_profile?.business_name ||
          item.username
    if (typeof name === "string" && name.trim() && !isPlaceholderName(name.trim())) return name.trim()
  }

  // A pickup address that starts with a place's name (not a plus code or a street number)
  if (typeof data.pickup_address === "string") {
    const first = data.pickup_address.split(",")[0].trim()
    if (first && !/^[A-Z0-9]{4}\+[A-Z0-9]{2,}/i.test(first) && !/^\d+\s+/.test(first)) return first
  }

  return undefined
}
