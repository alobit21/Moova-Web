import type { ComponentType } from "react"
import { MapPin, MessageSquare, ShieldCheck, Trophy, Users } from "lucide-react"
import driver1 from "@/assets/images/community/driver1.png"
import woman5 from "@/assets/images/community/woman5.png"
import woman7 from "@/assets/images/community/woman7.png"
import { LoaderIcon } from "@/components/brand/LoaderIcon"

/* ---------- Hero ---------- */

export interface HeroPhoto {
  label: string
  photo: string
  alt: string
  /** Where the card sits in the photo group and how it tilts, as % of the group and degrees */
  left: string
  top: string
  width: string
  rotate: number
}

/** The three people Moova works for, as tilted photo cards (the 1440 design's 580 x 640 group). */
export const HERO_PHOTOS: HeroPhoto[] = [
  {
    label: "Sellers",
    photo: woman7,
    alt: "A seller holding a stack of parcels",
    left: "1%",
    top: "7%",
    width: "51%",
    rotate: 4,
  },
  {
    label: "Buyers",
    photo: woman5,
    alt: "A buyer smiling at her phone, holding her shopping",
    left: "54%",
    top: "0%",
    width: "46%",
    rotate: -4,
  },
  {
    label: "Riders",
    photo: driver1,
    alt: "A Moova rider on his scooter with a delivery bag",
    left: "28%",
    top: "47%",
    width: "49%",
    rotate: 2.5,
  },
]

/* ---------- Mission ---------- */

export const MISSION_STATS = [
  { value: "300+", label: "Shops onboarded" },
  { value: "100K+", label: "Online buyers served" },
  { value: "500+", label: "Orders completed" },
]

/* ---------- Who we're looking for ---------- */

export interface Trait {
  /** A lucide icon, or LoaderIcon: the site's loader glyph, which spins 5s, then rests 3s */
  icon: ComponentType<{ className?: string }>
  title: string
  text: string
  tone: string
}

export const TRAITS: Trait[] = [
  {
    icon: ShieldCheck,
    title: "Trust first",
    text: "You protect the trust of sellers, riders and buyers in every decision, and you say so when something is not right.",
    tone: "bg-surface-merchant",
  },
  {
    icon: LoaderIcon,
    title: "Owner mindset",
    text: 'You take a problem from "someone should" to "done", even when it is not in your job title.',
    tone: "bg-surface-rider",
  },
  {
    icon: Users,
    title: "Close to the customer",
    text: "You talk to sellers, ride along with riders and read every buyer review. Data plus empathy.",
    tone: "bg-surface-buyer",
  },
  {
    icon: MapPin,
    title: "Built for Africa",
    text: "You start from everyday realities in Dar es Salaam: patchy data, mobile money, busy shops. Then you build.",
    tone: "bg-feed-pink",
  },
  {
    icon: MessageSquare,
    title: "Clear and kind",
    text: "You write and speak simply, in a small team where everyone needs to understand each other fast.",
    tone: "bg-feed-lilac",
  },
  {
    icon: Trophy,
    title: "Always learning",
    text: "You ship, measure and improve. You are curious about logistics, payments and small business.",
    tone: "bg-white",
  },
]

/* ---------- Open roles ---------- */

export interface OpenRole {
  title: string
  team: string
  place: string
  type: string
}

export const OPEN_ROLES: OpenRole[] = [
  { title: "Senior Flutter Engineer", team: "Engineering", place: "Dar es Salaam", type: "Full-time" },
  { title: "Product Designer", team: "Product", place: "Dar es Salaam (hybrid)", type: "Full-time" },
  { title: "Rider Operations Lead", team: "Operations", place: "Dar es Salaam", type: "Full-time" },
  { title: "Seller Growth Associate", team: "Growth", place: "Dar es Salaam", type: "Full-time" },
]

/** The Role choice for someone applying without one of the open roles ("Send an open application"). */
export const OPEN_APPLICATION = "Open application"

/* ---------- How we hire ---------- */

export const HIRING_STEPS = [
  { title: "Apply", text: "Send your CV and a few lines on why Moova." },
  { title: "Intro call", text: "A 30-minute chat with the team about you and the role." },
  { title: "Skills task", text: "A short, paid task based on a real Moova problem." },
  { title: "Meet the team", text: "Meet the founders, then we make a decision together." },
]

/* ---------- Apply ---------- */

/**
 * "We reply to everyone within … days": the number is cut off in the design. Until it is given, the
 * line stops after its first sentence.
 */
export const REPLY_WITHIN_DAYS: number | undefined = undefined

export const APPLY_CHECKLIST = [
  "Your CV (PDF or DOC)",
  "A link to your work, LinkedIn or GitHub",
  "A few lines on why Moova, in your own words",
]
