import { getWhatsAppLink, WHATSAPP_LINK } from "@/api"
import { openCookieSettings } from "@/lib/cookie-consent"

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
  | "getApp"
  | "googlePlay"
  | "appStore"
  | "contact"
  | "careers"
  | "stories"
  | "shopLink"
  | "verified"
  | "faq"
  | "cookiePolicy"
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
  track: "/tracking",
  support: SUPPORT_PHONE,
  getApp: undefined,
  googlePlay: undefined,
  appStore: undefined,
  contact: "/company#contact",
  /* Careers and Contact are the last parts of the Company page */
  careers: "/company#careers",
  /* The sellers' stories, under Online Business */
  stories: "/stories",
  /* The Moova Link section of Sellers */
  shopLink: "/sellers#moova-link",
  /* Verified Purchase reviews: the rating section of Customers */
  verified: "/customers#rate",
  /* The FAQ section of Home */
  faq: "/#faq",
  /* "Cookies and website technologies" in the Terms */
  cookiePolicy: "/terms-and-conditions#section-15",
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

/** A menu item that does something on the page instead of leading to another. */
export interface NavAction {
  label: string
  onSelect: () => void
}

/** A header tab that opens a list of pages instead of leading to one. */
export interface NavMenu {
  label: string
  links: (NavLink | NavAction)[]
}

/** The header's tabs, in order. */
export const SITE_NAV: (NavLink | NavMenu)[] = [
  { label: "Home", href: "/" },
  {
    label: "Online Business",
    links: [
      { label: "Sellers", href: "/sellers" },
      { label: "Trusted Templates", href: "/templates" },
      { label: "Stories", href: "/stories" },
    ],
  },
  { label: "Riders", href: "/riders" },
  { label: "Customers", href: "/customers" },
  { label: "Tracking", href: "/tracking" },
  {
    label: "Company",
    links: [
      { label: "Our Story", href: "/company" },
      { label: "Career", href: "/company#careers" },
      { label: "Contact Us", href: "/company#contact" },
    ],
  },
]

/** The header's More button, beside the tabs. */
export const MORE_NAV: NavMenu = {
  label: "More",
  links: [
    { label: "Contact Us", href: "/company#contact" },
    { label: "Seller FAQ", href: "/sellers#seller-faqs" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cookie settings", onSelect: openCookieSettings },
  ],
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href)
}
