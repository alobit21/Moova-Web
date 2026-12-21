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
  | "notifyTemplates"
  | "track"
  | "support"
  | "login"
  | "getApp"
  | "googlePlay"
  | "appStore"
  | "contact"
  | "careers"
  | "stories"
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
  notifyTemplates: getWhatsAppLink("Hi Moova, notify me when Moova Link templates launch."),
  track: "/customers#track",
  support: SUPPORT_PHONE,
  login: undefined,
  getApp: undefined,
  googlePlay: undefined,
  appStore: undefined,
  contact: "/company#contact",
  /* Careers and Contact are the last parts of the Company page */
  careers: "/company#careers",
  /* The founder's story on the Company page */
  stories: "/company#story",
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
