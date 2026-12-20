import { getWhatsAppLink, WHATSAPP_LINK } from "@/api"

/**
 * Where the site's calls to action lead. A value left undefined has no destination yet:
 * components render it as plain text rather than a dead link.
 */
export const SITE_LINKS: Record<
  | "startFree"
  | "getQuote"
  | "claimOffer"
  | "track"
  | "login"
  | "getApp"
  | "googlePlay"
  | "appStore"
  | "contact"
  | "joinAsRider"
  | "riderTeam"
  | "driverGooglePlay"
  | "driverAppStore",
  string | undefined
> = {
  startFree: WHATSAPP_LINK,
  getQuote: getWhatsAppLink("Hi Moova, I'd like a delivery quote."),
  claimOffer: getWhatsAppLink("Hi Moova, I'd like to claim the beta offer with code WELCOME1."),
  track: "/tracking",
  login: undefined,
  getApp: undefined,
  googlePlay: undefined,
  appStore: undefined,
  /* No contact page yet */
  contact: undefined,
  /* The Moova Driver app, for riders. "Join as rider" leads to the Riders page's closing card. */
  joinAsRider: "#rider-cta",
  riderTeam: undefined,
  driverGooglePlay: undefined,
  driverAppStore: undefined,
}

export interface NavLink {
  label: string
  href: string
}

/** The audience pages of the revamp. */
export const SITE_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Sellers", href: "/sellers" },
  { label: "Riders", href: "/riders" },
  { label: "Customers", href: "/customers" },
  { label: "Company", href: "/company" },
]

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href)
}
