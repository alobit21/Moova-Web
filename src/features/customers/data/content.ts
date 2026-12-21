import { MessageSquare, Star, UsersRound, Check, type LucideIcon } from "lucide-react"
import buyerRateDelivery from "@/assets/images/moova pngs/Buyer rate delivery.png"
import buyerReviewThanks from "@/assets/images/moova pngs/Buyer review thanks.png"
import type { Faq } from "@/components/sections/FaqSection"
import type { ParcelView } from "../lib/parcel-view"
import { EXAMPLE_NUMBER } from "@/components/brand/sms-messages"

/** A step of "Your parcel, every step of the way.". */
export interface TrackStep {
  title: string
  description: string
  /** The line under the steps while this one shows */
  note: string
  /** The panel's background, a Tailwind class */
  panelTone: string
  /** The pill in the panel */
  pill: string
}

export const TRACK_STEPS: TrackStep[] = [
  {
    title: "Find the SMS from MOOVA",
    description: "It arrives as soon as the shop sends your order. Your number starts with MOV-.",
    note: "No SMS yet? Ask the shop for your MOV- number.",
    panelTone: "bg-surface-buyer",
    pill: "This is your tracking number",
  },
  {
    title: "Tap the link or enter the number",
    description: "The tracking page opens in your browser. Nothing to install.",
    note: "Works on any phone with a browser.",
    panelTone: "bg-surface-merchant",
    pill: "No app. No account. Just your number.",
  },
  {
    title: "Follow your rider, then confirm",
    description: "See the rider's name, plate and progress. Call them if needed, then rate the delivery.",
    note: "After delivery you get a short link to rate it.",
    panelTone: "bg-surface-rider",
    pill: "Call your rider any time",
  },
]

/** The design's example parcel on step 3, as the live tracking card shows a real one. */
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

/** The chat on "Without Moova": time, message, and how far it got. */
export const SILENT_CHAT = [
  { time: "09:02", text: "You: Payment sent. TZS 45,000 ✓", state: "Delivered" },
  { time: "09:30", text: "Shop: Still packing, it will come today", state: "Read" },
  { time: "13:10", text: "You: Any update on my order?", state: "Seen" },
  { time: "17:45", text: "You: Hello?? Is this a scam?", state: "No reply" },
]

/** A card of "No guessing. No chasing. No surprises.". */
export interface BuyerPerk {
  icon: LucideIcon
  title: string
  description: string
  /** Tailwind background class */
  tone: string
}

export const BUYER_PERKS: BuyerPerk[] = [
  {
    icon: UsersRound,
    title: "Know who's bringing it",
    description: "Rider name, plate and live progress, with a call button if you need it.",
    tone: "bg-surface-buyer",
  },
  {
    icon: MessageSquare,
    title: "No app. No account.",
    description: "Everything arrives by SMS with a link. Works on any phone.",
    tone: "bg-surface-merchant",
  },
  {
    icon: Check,
    title: "Delivery confirmed",
    description: "You get instant confirmation the moment your parcel lands.",
    tone: "bg-surface-rider",
  },
  {
    icon: Star,
    title: "Your review counts",
    description: "Rate the delivery. Your Verified Purchase review helps the next buyer.",
    tone: "bg-feed-pink",
  },
]

/** The two rating screens of "Rate it in one tap.". */
export const RATING_SCREENS = [
  { src: buyerRateDelivery, alt: "Rating the delivery: how was your shopping experience, with five stars to tap" },
  { src: buyerReviewThanks, alt: "Thank you for sharing your experience: the review is submitted as a Verified Purchase" },
]

export const BUYER_FAQS: Faq[] = [
  {
    question: "Do I need the Moova app?",
    answer: "No. You get SMS updates with a tracking link that opens in your browser.",
  },
  {
    question: "Where is my tracking number?",
    answer: `In the SMS from MOOVA. It starts with MOV-, for example ${EXAMPLE_NUMBER}.`,
  },
  {
    question: "The rider can't find me. What do I do?",
    answer: "Open your tracking link and tap Call rider, or reply to the shop.",
  },
  {
    question: "How do I pay for delivery?",
    answer: "Usually cash to the rider on delivery, or as agreed with the shop.",
  },
  {
    question: "Is my rating public?",
    answer:
      "Your rating is shown as a Verified Purchase review on the shop's Moova profile, without your phone number.",
  },
]
