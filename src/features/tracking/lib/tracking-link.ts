/** The query parameter a tracking link carries its number in (?orderNumber=MOV-…), as the old page used. */
export const TRACKING_NUMBER_PARAM = "orderNumber"

/** The Tracking page, showing this parcel. */
export function trackingPath(number: string) {
  return `/tracking?${new URLSearchParams({ [TRACKING_NUMBER_PARAM]: number })}`
}
