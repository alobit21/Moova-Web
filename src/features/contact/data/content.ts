import { Bike, Box, MapPin, MessageSquare, Phone, type LucideIcon } from "lucide-react"
import { SUPPORT_EMAIL, WHATSAPP_DISPLAY_PHONE } from "@/api"
import { SITE_LINKS } from "@/lib/site-links"

/* ---------- The form ---------- */

/** What a message can be about: the About choices, and the chips that pick one. The first is the default. */
export const CONTACT_TOPICS = [
  "A delivery or parcel",
  "My shop on Moova",
  "Riding with Moova",
  "Partnerships",
  "Press",
  "Something else",
]

/* ---------- The ways to reach Moova ---------- */

export interface ContactWay {
  icon: LucideIcon
  title: string
  value: string
  note: string
  /** Tapping the card copies the value ("Tap to copy" is its note) */
  copy?: boolean
}

export const CONTACT_WAYS: ContactWay[] = [
  { icon: Phone, title: "Call or SMS", value: WHATSAPP_DISPLAY_PHONE, note: "Tap to copy", copy: true },
  { icon: MessageSquare, title: "Email", value: SUPPORT_EMAIL, note: "Tap to copy", copy: true },
  { icon: MapPin, title: "Hours", value: "Monday to Saturday, 8am to 8pm EAT", note: "Riders on the road every day" },
  { icon: MapPin, title: "Office", value: "Dar es Salaam, Tanzania", note: "Makumbusho" },
]

/* ---------- Quick help ---------- */

export interface HelpCard {
  icon: LucideIcon
  title: string
  text: string
  link: { label: string; href: string | undefined }
  tone: string
}

export const HELP_CARDS: HelpCard[] = [
  {
    icon: Box,
    title: "For sellers",
    text: "Getting started, Boda Wangu, pricing and your Moova Link.",
    link: { label: "Seller FAQs", href: "/sellers#seller-faqs" },
    tone: "bg-surface-merchant",
  },
  {
    icon: Bike,
    title: "For riders",
    text: "Joining, documents, earnings, levels and EV bikes.",
    link: { label: "Rider FAQs", href: "/riders#rider-faq" },
    tone: "bg-surface-rider",
  },
  {
    icon: MapPin,
    title: "For buyers",
    text: "Tracking numbers, rider contact and rating your delivery.",
    link: { label: "Track a parcel", href: SITE_LINKS.track },
    tone: "bg-surface-buyer",
  },
]
