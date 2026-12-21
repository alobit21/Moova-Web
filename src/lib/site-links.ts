import { getWhatsAppLink, WHATSAPP_LINK } from "@/api"

/** The support line, as the footer shows it */
const SUPPORT_PHONE = "tel:+255753156659"

/**
 * Where the site's calls to action lead. A value left undefined has no destination yet:
 * components render it as plain text rather than a dead link.
 */
export const SITE_LINKS: Record<
  | "startFree"
  | "getQuote"
  | "claimOffer"
  | "track"
  | "support"
  | "login"
  | "getApp"
  | "googlePlay"
  | "appStore"
  | "contact"
  | "careers"
  | "shopLink"
  | "verified"
  | "faq"
  | "joinAsRider"
  | "riderTeam"
  | "driverGooglePlay"
  | "driverAppStore",
  string | undefined
> = {
  startFree: WHATSAPP_LINK,
  getQuote: getWhatsAppLink("Hi Moova, I'd like a delivery quote."),
  claimOffer: getWhatsAppLink("Hi Moova, I'd like to claim the beta offer with code WELCOME1."),
  track: "/customers#track",
  support: SUPPORT_PHONE,
  login: undefined,
  getApp: undefined,
  googlePlay: undefined,
  appStore: undefined,
  /* No contact page yet: contacting the team calls the support line */
  contact: SUPPORT_PHONE,
  /* No careers page yet */
  careers: undefined,
  /* The Moova Link section of Sellers */
  shopLink: "/sellers#moova-link",
  /* Verified Purchase reviews: the rating section of Customers */
  verified: "/customers#rate",
  /* The FAQ section of Home */
  faq: "/#faq",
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
