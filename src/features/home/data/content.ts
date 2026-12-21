import {
  Bike,
  ChartNoAxesColumn,
  Link2,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Repeat,
  ShieldCheck,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import type { Faq } from "@/components/sections/FaqSection"
import createDelivery from "@/assets/images/moova pngs/Create delivery.png"
import merchantHome from "@/assets/images/moova pngs/Merchant home.png"
import orderConfirmed from "@/assets/images/moova pngs/Order confirmed.png"
import almostThere from "@/assets/images/moova pngs/Almost there.png"
import orderDelivered from "@/assets/images/moova pngs/Order delivered.png"
import driver1 from "@/assets/images/community/driver1.png"
import driver2 from "@/assets/images/community/driver2.png"
import driver3 from "@/assets/images/community/driver3.png"
import woman1 from "@/assets/images/community/woman1.png"
import woman2 from "@/assets/images/community/woman2.png"
import woman3 from "@/assets/images/community/woman3.png"
import woman4 from "@/assets/images/community/woman4.png"
import woman5 from "@/assets/images/community/woman5.png"
import woman6 from "@/assets/images/community/woman6.png"
import woman7 from "@/assets/images/community/woman7.png"

/* ---------- Every online seller knows this day ---------- */

/** One moment of the seller's day: its tab, the time line over the heading, and its text. */
export interface SellerDayMoment {
  tab: string
  eyebrow: string
  title: string
  text: string
  /** How long the moment stays before the next, in ms (the reference: 5s, the last 7s) */
  durationMs: number
}

export const SELLER_DAY: SellerDayMoment[] = [
  {
    tab: "01 The sale",
    eyebrow: "09:12 · Your post is working",
    title: "Three orders before lunch.",
    text: 'You post a new item on Instagram. The DMs start: "I want this!", "Still available?", "Send to Mbezi". This is the moment every seller waits for.',
    durationMs: 5000,
  },
  {
    tab: "02 The scramble",
    eyebrow: "11:40 · Then the hard part",
    title: "Now you need a rider. Fast.",
    text: 'You call one rider. No answer. Another is busy. Twelve minutes gone, and your customer asks again: "Is it coming today?"',
    durationMs: 5000,
  },
  {
    tab: "03 The doubt",
    eyebrow: "17:30 · Then the silence",
    title: "The parcel left. Now you just hope.",
    text: "Did it arrive? Is she happy? Will she ever buy again? And the next buyer who finds your page: how will they know they can trust you?",
    durationMs: 5000,
  },
  {
    tab: "04 The relief",
    eyebrow: "With Moova · 11:42",
    title: "Rider found in 2 minutes. Customer smiling at 12:20.",
    text: "Moova finds the rider, texts your buyer at every step, and turns every delivered order into a Verified review that sells for you tomorrow.",
    durationMs: 7000,
  },
]

export const NEW_ORDER_TIMES = ["09:12", "09:40", "10:05"]

export const RIDER_CALLS = [
  { label: "Calling rider 1", note: "no answer" },
  { label: "Calling rider 2", note: "busy" },
  { label: "Calling rider 3", note: "too far" },
  { label: 'Customer: "Is it coming today?"', note: "2 missed" },
]

export const SELLER_DOUBTS = [
  "Did my customer receive it?",
  "Are they happy?",
  "When will they buy again?",
  "Can a new buyer trust me?",
  "Is this shop even real?",
]

export const MERCHANT_HOME_SCREEN = merchantHome

/* ---------- The first sale is marketing ---------- */

export interface SellerPain {
  icon: LucideIcon
  title: string
  time: string
  text: string
}

export const SELLER_PAINS: SellerPain[] = [
  { icon: MessageSquare, title: "Where is my order?!", time: "10:42", text: 'Third message from Asha: "Where is my order?? You said today."' },
  { icon: ShieldCheck, title: "Is this shop even real?", time: "11:05", text: "Buyer won't pay before seeing proof. You send screenshots... again." },
  { icon: Phone, title: "Calling 5 riders", time: "11:30", text: "None picked up. Your parcel is still on the counter." },
  { icon: Star, title: "1-star: never arrived", time: "14:15", text: "One lost order, and your next 10 buyers see it." },
]

/* ---------- One order. Five moments. ---------- */

export interface OrderMoment {
  title: string
  text: string
  screen: string
  screenAlt: string
}

export const ORDER_MOMENTS: OrderMoment[] = [
  {
    title: "A buyer orders in your DMs",
    text: '"I want this!" Open Moova and tap Create delivery.',
    screen: merchantHome,
    screenAlt: "The Moova Merchant home screen with Create delivery",
  },
  {
    title: "Create the delivery in seconds",
    text: "Pickup, drop-off, product. Fee shown upfront: TZS 3,500, ~35 min.",
    screen: createDelivery,
    screenAlt: "The Create delivery form with pickup, drop-off and the fee",
  },
  {
    title: "A rider is matched",
    text: "From Moova's riders or your own Boda Wangu. The driver heads to your shop.",
    screen: orderConfirmed,
    screenAlt: "Order confirmed, with the driver heading to the shop",
  },
  {
    title: "Your buyer is kept in the loop",
    text: "Your customer gets an SMS with the order and a live tracking link.",
    screen: almostThere,
    screenAlt: "Almost there: the driver is near the delivery location",
  },
  {
    title: "Delivered, rated, ready to reorder",
    text: "Your buyer rates the delivery. Reorder in one tap next time.",
    screen: orderDelivered,
    screenAlt: "Order delivered, with the delivery to rate",
  },
]

/** Each moment stays this long (the reference's 3.5s). */
export const ORDER_MOMENT_MS = 3500

/* ---------- Every delivery speaks for your business ---------- */

/** One pass of Home's self-scrolling rows (the reference's 30s marquees). */
export const HOME_MARQUEE_MS = 30_000

export const SMS_PERKS = ['Fewer "where is my order?" calls', "Instant delivery confirmation", "Ratings collected automatically"]

/* ---------- How much is your next delivery? ---------- */

export const QUOTE_POINTS = [
  "Transparent pricing before you confirm",
  "Same-day delivery across Dar es Salaam",
  "Your first delivery is on us (WELCOME1)",
]

export const QUOTE_EXAMPLE = {
  pickup: "Mwanga Shop, Kariakoo",
  dropOff: "Mikocheni B, Dar es Salaam",
  fee: "TZS 3,500",
  time: "~35 min",
}

/* ---------- Your reputation, proven ---------- */

export interface ReputationQuote {
  icon: LucideIcon
  quote: string
  text: string
}

export const REPUTATION_QUOTES: ReputationQuote[] = [
  {
    icon: MessageSquare,
    quote: '"I need to prove myself to every new customer."',
    text: "Screenshots, voice notes, begging for trust. Result: slow growth.",
  },
  {
    icon: ShieldCheck,
    quote: '"My reputation proves my business for me."',
    text: "Verified reviews and on-time stats work while you sell. Result: repeat buyers.",
  },
]

/* ---------- Everything a social seller needs ---------- */

export interface SellerTool {
  icon: LucideIcon
  title: string
  text: string
  /** Tailwind background class of the card */
  tone: string
}

export const SELLER_TOOLS: SellerTool[] = [
  { icon: Package, title: "Create delivery in seconds", text: "Pickup, drop-off and price in one form. Your buyer gets an SMS with a tracking link.", tone: "bg-surface-merchant" },
  { icon: Repeat, title: "Reorder in 1 tap", text: "Repeat customers, repeat routes. Everything pre-filled from last time.", tone: "bg-feed-lilac" },
  { icon: Bike, title: "Boda Wangu: bring your rider", text: "Invite the riders you already trust by SMS. Track their performance in one list.", tone: "bg-surface-rider" },
  { icon: Users, title: "My Customers", text: "See who buys, who is on time, and who hasn't come back. Send them a reminder.", tone: "bg-feed-pink" },
  { icon: ChartNoAxesColumn, title: "Smart Sales", text: "Record sales in seconds, import your paper book, get daily and weekly reports.", tone: "bg-surface-buyer" },
  { icon: Link2, title: "Shop Link", text: "A shareable shop page with your products and contact buttons for your bio.", tone: "bg-white" },
  { icon: MapPin, title: "Live tracking", text: "Rider name, plate and live location for you and your buyer.", tone: "bg-surface-merchant" },
  { icon: LoaderIcon, title: "Needs attention", text: "Failed deliveries and late riders flagged on your dashboard before buyers complain.", tone: "bg-white" },
  { icon: MessageSquare, title: "SMS reminders", text: "Leo suggests who to follow up with. The SMS is ready to send.", tone: "bg-surface-buyer" },
]

/* ---------- For riders ---------- */

export const RIDER_STATS = [
  { value: "80%", label: "of every delivery fee is yours" },
  { value: "5", label: "levels, Copper → Platinum" },
  { value: "500K", label: "TZS game prize pools" },
]

export const RIDER_SPLIT = { fee: "TZS 4,000", kept: "TZS 3,200", kijumbe: "TZS 800", keptShare: 80 }

export const RIDER_GOAL = {
  title: "Own my motorbike",
  saved: "TZS 828,000",
  target: "TZS 1,800,000",
  reached: 46,
  eta: "~3 months to go at TZS 10,000/day",
  chips: ["+ TZS 37,500 game rewards", "Level: Silver"],
}

/* ---------- For buyers ---------- */

export interface BuyerUpdate {
  icon: LucideIcon
  /** Tailwind classes of the icon tile */
  tone: string
  title: string
  text: string
}

export const BUYER_UPDATES: BuyerUpdate[] = [
  { icon: Package, tone: "bg-surface-merchant text-ink", title: "Order created", text: "We received your order from Mwanga_Shop. No. MOV-20260103." },
  { icon: Bike, tone: "bg-feed-pink text-ink", title: "Order picked up", text: "Your order has been picked up and is on its way to you." },
  { icon: ShieldCheck, tone: "bg-surface-buyer text-trust-strong", title: "Order delivered", text: "Your order has been delivered. Thanks for choosing Moova!" },
]

export const BUYER_SCREEN = almostThere

/* ---------- Shops that turn first-time buyers into loyal customers ---------- */

/** A shop's initials on the orbit, with its disc colour (Tailwind background and text classes). */
export interface ShopInitials {
  initials: string
  tone: string
  /** Where on the orbit, in degrees clockwise from the top */
  angle: number
  /** Disc size in px at the design's 1440 */
  size: number
}

const DISC = {
  ink: "bg-brand-primary text-white",
  orange: "bg-energy text-white",
  yellow: "bg-reward text-ink",
  pink: "bg-feed-pink text-ink",
  lilac: "bg-feed-lilac text-ink",
  blue: "bg-action text-white",
  green: "bg-trust text-white",
  white: "bg-white text-ink",
} as const

export const SHOP_INITIALS: ShopInitials[] = [
  { initials: "MS", tone: DISC.ink, angle: -6, size: 100 },
  { initials: "NB", tone: DISC.pink, angle: 30, size: 76 },
  { initials: "MR", tone: DISC.yellow, angle: 48, size: 108 },
  { initials: "GH", tone: DISC.blue, angle: 80, size: 84 },
  { initials: "LH", tone: DISC.lilac, angle: 98, size: 96 },
  { initials: "ZC", tone: DISC.green, angle: 128, size: 76 },
  { initials: "KT", tone: DISC.orange, angle: 152, size: 108 },
  { initials: "TN", tone: DISC.white, angle: 176, size: 84 },
  { initials: "RS", tone: DISC.pink, angle: 190, size: 96 },
  { initials: "SZ", tone: DISC.green, angle: 214, size: 76 },
  { initials: "SA", tone: DISC.lilac, angle: 228, size: 108 },
  { initials: "SH", tone: DISC.ink, angle: 250, size: 84 },
  { initials: "KB", tone: DISC.yellow, angle: 262, size: 96 },
  { initials: "MA", tone: DISC.blue, angle: 290, size: 76 },
  { initials: "JK", tone: DISC.orange, angle: 316, size: 108 },
  { initials: "BW", tone: DISC.ink, angle: 340, size: 84 },
]

export const SHOP_STATS = [
  { value: "500+", label: "Orders completed" },
  { value: "100K+", label: "Online buyers served" },
  { value: "300+", label: "Shops onboarded" },
]

/* ---------- From the community ---------- */

export interface CommunityPost {
  role: "Seller" | "Buyer" | "Rider"
  handle: string
  text: string
  photo: string
  photoAlt: string
}

/** The role chip's colours. */
export const ROLE_TONES: Record<CommunityPost["role"], string> = {
  Seller: "bg-surface-merchant",
  Buyer: "bg-surface-buyer",
  Rider: "bg-reward",
}

export const COMMUNITY_POSTS: CommunityPost[] = [
  { role: "Seller", handle: "neema.boutique", text: "Packed 14 orders before noon. Moova found riders for all of them.", photo: woman7, photoAlt: "A seller holding a stack of parcels" },
  { role: "Buyer", handle: "asha_mbezi", text: "Got the SMS, watched the rider, opened the door.", photo: woman4, photoAlt: "A buyer unpacking her parcels at home" },
  { role: "Rider", handle: "juma.rides", text: "Orders find me now. No more waiting at the stage.", photo: driver2, photoAlt: "A Moova rider on his motorbike with a delivery box" },
  { role: "Buyer", handle: "zawadi.k", text: "First time buying on Instagram without worrying.", photo: woman5, photoAlt: "A happy buyer with her phone and shopping bag" },
  { role: "Seller", handle: "kicks.tz", text: 'My customers stopped asking "where is it?"', photo: woman2, photoAlt: "A seller checking orders on her phone" },
  { role: "Rider", handle: "boda.salva", text: "Reached Silver this month. Gold is next.", photo: driver3, photoAlt: "A rider on the road with a delivery box" },
  { role: "Buyer", handle: "mama.rehema", text: "Ordered at 9, delivered by 11. Thank you, Moova!", photo: woman6, photoAlt: "A buyer with her shopping bag" },
  { role: "Buyer", handle: "lulu.shops", text: "I check a shop's Verified reviews before I pay.", photo: woman3, photoAlt: "A buyer paying on her phone" },
  { role: "Seller", handle: "styleby.amina", text: "Verified reviews made new buyers trust my page.", photo: woman1, photoAlt: "A seller on a call with her shopping bags" },
  { role: "Rider", handle: "rider.baraka", text: "13 trips, daily goal reached, home before dark.", photo: driver1, photoAlt: "A rider on his scooter with a delivery bag" },
]

/* ---------- Start free ---------- */

export const FREE_FEATURES = ["Create unlimited deliveries", "Live tracking + SMS updates", "Boda Wangu: your own riders", "Basic dashboard"]
export const PREMIUM_FEATURES = ["Advanced sales reports", "Smart Sales automations", "Verified badge boosts", "Priority support"]

/* ---------- Questions, answered ---------- */

export const HOME_FAQS: Faq[] = [
  { question: "Do my customers need to download the Moova app?", answer: "No. Buyers get SMS updates with a tracking link. No download, no account." },
  { question: "Can I use my own rider?", answer: "Yes. Invite the riders you already trust with Boda Wangu. They join by SMS and you track them like any Moova rider." },
  { question: "What is free and what is premium?", answer: "Creating deliveries, tracking, buyer updates and your own riders are free. Premium tools are coming soon." },
  { question: "Which areas do you deliver to?", answer: "Dar es Salaam today, with more cities coming." },
  { question: "How do buyers pay for delivery?", answer: "Cash on delivery to the rider, or as agreed with your shop." },
  { question: "What if an order is damaged or lost?", answer: "Every delivery has proof of pickup and drop-off. Contact support and we will resolve it with you." },
]
