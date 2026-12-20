import riderNewOrder from "@/assets/images/moova pngs/Rider new order.png"
import riderEarnings from "@/assets/images/moova pngs/Rider earnings.png"
import riderMchezo from "@/assets/images/moova pngs/Rider Mchezo.png"
import merchantInviteDriver from "@/assets/images/moova pngs/Merchant invite driver.png"
import driverSmsInvite from "@/assets/images/moova pngs/Driver SMS invite.png"
import driverAcceptInvite from "@/assets/images/moova pngs/Driver accept invite.png"
import type { Faq } from "@/components/sections/FaqSection"
import type { Testimonial } from "@/components/sections/TestimonialsSection"

/** A card of "Why riders choose Moova.". */
export interface RiderReason {
  title: string
  description: string
  screen: string
  screenAlt: string
  /** Tailwind background class */
  tone: string
}

export const RIDER_REASONS: RiderReason[] = [
  {
    title: "Orders come to you.",
    description: "Go online and requests arrive with the route and your pay before you accept.",
    screen: riderNewOrder,
    screenAlt: "A new delivery request on the map, with the pay and the distance",
    tone: "bg-reward",
  },
  {
    title: "Keep 80% of every trip.",
    description: "Moova's kijumbe is a simple 20%. The other 80% is yours, tracked shilling by shilling in your Earnings tab.",
    screen: riderEarnings,
    screenAlt: "Mapato ya leo hii: today's earnings in the Moova Driver app",
    tone: "bg-surface-buyer",
  },
  {
    title: "Play, level up, win.",
    description: "Verified deliveries earn points in Michezo Hub and share in prize pools.",
    screen: riderMchezo,
    screenAlt: "Mchezo wa TZS 500,000: a live Michezo Hub game with the rider's points",
    tone: "bg-feed-lilac",
  },
]

/** The monthly running cost bars of the EV card: the fuel bike is the full bar. */
export const EV_COSTS = [
  { label: "Fuel motorcycle", amount: 105_000, bar: "bg-energy" },
  { label: "Moova EV bike", amount: 30_000, bar: "bg-trust" },
]

export const EV_STATS = [
  { value: "150 km", label: "range per day" },
  { value: "3 days", label: "per full charge" },
  { value: "0", label: "fuel stops" },
]

/** A step of Boda Wangu, the shop inviting the rider it already works with. */
export interface BodaStep {
  who: string
  /** Tailwind classes for the who pill */
  whoTone: string
  title: string
  description: string
  screen: string
  screenAlt: string
}

export const BODA_STEPS: BodaStep[] = [
  {
    who: "The shop",
    whoTone: "bg-surface-merchant-strong",
    title: "The shop adds you",
    description: "In Moova Merchant, the shop types your phone number under Boda Wangu.",
    screen: merchantInviteDriver,
    screenAlt: "Invite Driver: the shop enters the rider's phone number in Moova Merchant",
  },
  {
    who: "You (rider)",
    whoTone: "bg-reward",
    title: "You get an SMS invite",
    description: "A text from MOOVA arrives with a link. No app needed to open it.",
    screen: driverSmsInvite,
    screenAlt: "The SMS from MOOVA with the invite link, on the rider's lock screen",
  },
  {
    who: "You (rider)",
    whoTone: "bg-reward",
    title: "Accept and get priority",
    description: "Tap Accept. You see that shop's orders before anyone else.",
    screen: driverAcceptInvite,
    screenAlt: "The shop's invitation with the Accept Invitation button",
  },
]

export const BODA_PERKS = ["Priority orders from that shop", "Manage deliveries by SMS", "Daily summary of your earnings"]

export const RIDER_TESTIMONIALS: Testimonial[] = [
  {
    quote: "I no longer wait at the stage all day. Orders come to my phone.",
    name: "Salvatory Y.",
    initials: "SY",
    role: "Rider · Kinondoni",
  },
  {
    quote: "The EV bike changed my month. I spend far less on fuel.",
    name: "Juma M.",
    initials: "JM",
    role: "Rider · Kariakoo",
  },
  {
    quote: "Reaching Gold level felt like a promotion.",
    name: "Rehema K.",
    initials: "RK",
    role: "Rider · Mikocheni",
  },
]

/** The rider FAQs; the first one starts open, as in the design. */
export const RIDER_FAQS: Faq[] = [
  {
    question: "What do I need to become a Moova rider?",
    answer: "A valid driving licence, national ID, vehicle documents and a smartphone.",
  },
  {
    question: "How do I get paid?",
    answer:
      "You collect the delivery fee at drop-off. You keep 80%, and Moova's kijumbe (our service fee) is 20%. Both are shown on every order, with no hidden charges.",
  },
  {
    question: "Can I decline an order?",
    answer: "Yes. Declining has no penalty, though frequent declines may affect priority.",
  },
  {
    question: "How does the Michezo Hub game work?",
    answer: "Each verified delivery earns 10 points. Reach 100 points in a game to qualify for the prize pool, paid via M-Pesa.",
  },
  {
    question: "Can I get an EV bike?",
    answer: "Talk to the rider team about EV availability in your area.",
  },
]
