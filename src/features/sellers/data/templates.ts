import kariakooPreview from "@/assets/images/sellers/templates/kariakoo.png"
import kinondoniPreview from "@/assets/images/sellers/templates/kinondoni.png"
import mbeziPreview from "@/assets/images/sellers/templates/mbezi.png"
import msasaniPreview from "@/assets/images/sellers/templates/msasani.png"
import oysterBayPreview from "@/assets/images/sellers/templates/oyster-bay.png"
import sinzaPreview from "@/assets/images/sellers/templates/sinza.png"
import kariakooPage from "@/assets/images/sellers/templates/pages/kariakoo.png"
import kinondoniPage from "@/assets/images/sellers/templates/pages/kinondoni.png"
import msasaniPage from "@/assets/images/sellers/templates/pages/msasani.png"
import sinzaPage from "@/assets/images/sellers/templates/pages/sinza.png"

/** The "Browse by" choice that shows every template. */
export const ALL_TEMPLATES = "All templates"

export const TEMPLATE_CATEGORIES = ["Fashion", "Beauty", "Food & Bakery", "Electronics", "Home & Decor", "Everyday & gifts"]

export interface MoovaLinkTemplate {
  /** Templates are named after Dar es Salaam neighbourhoods */
  place: string
  category: string
  /** The top of the template's page: the shop card and its rating */
  preview: string
  shop: string
}

export const TEMPLATES: MoovaLinkTemplate[] = [
  { place: "Kariakoo", category: "Fashion", preview: kariakooPreview, shop: "Mwanga Shop" },
  { place: "Msasani", category: "Beauty", preview: msasaniPreview, shop: "Neema Beauty" },
  { place: "Sinza", category: "Food & Bakery", preview: sinzaPreview, shop: "Mama Rehema Bakes" },
  { place: "Mbezi", category: "Electronics", preview: mbeziPreview, shop: "Gadget Hub TZ" },
  { place: "Oyster Bay", category: "Home & Decor", preview: oysterBayPreview, shop: "Lulu Home" },
  { place: "Kinondoni", category: "Everyday & gifts", preview: kinondoniPreview, shop: "Zawadi Corner" },
]

/** The templates' whole pages, top to bottom, for the full page preview. */
export const TEMPLATE_PAGES = [
  { place: "Kariakoo", category: "Fashion", page: kariakooPage, shop: "Mwanga Shop" },
  { place: "Msasani", category: "Beauty", page: msasaniPage, shop: "Neema Beauty" },
  { place: "Sinza", category: "Food & Bakery", page: sinzaPage, shop: "Mama Rehema Bakes" },
  { place: "Kinondoni", category: "Everyday & gifts", page: kinondoniPage, shop: "Zawadi Corner" },
]

/** The pages fanned out behind "Your Moova Link already works", back to front. */
export const LIVE_PAGES_STACK = [kinondoniPreview, mbeziPreview, msasaniPreview, kariakooPreview]
