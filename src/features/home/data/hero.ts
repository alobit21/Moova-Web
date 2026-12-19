import { Asterisk, Bike, Check, MessageSquare, Phone, Star, type LucideIcon } from "lucide-react"

export interface HeroNotification {
  icon: LucideIcon
  /** Tailwind classes for the icon tile */
  tone: string
  title: string
  time: string
  body: string
  /** Position inside the 630 x 660 mockup stage */
  position: string
}

export const HERO_NOTIFICATIONS: HeroNotification[] = [
  {
    icon: Bike,
    tone: "bg-surface-merchant-strong text-ink",
    title: "Driver assigned",
    time: "09:41",
    body: "Salvatory Y. (MC 124) is bringing your order. Track: moova.co.tz",
    position: "left-0 top-[433px]",
  },
  {
    icon: Check,
    tone: "bg-surface-buyer text-trust-strong",
    title: "Order delivered",
    time: "10:12",
    body: "Delivered to Goba Njia Nne. Thanks for choosing Moova!",
    position: "left-[60px] top-[541px]",
  },
]

export interface FeatureChip {
  icon: LucideIcon
  label: string
}

export const HERO_FEATURE_CHIPS: FeatureChip[] = [
  { icon: MessageSquare, label: "Live updates on orders" },
  { icon: Star, label: "Highly rated riders" },
  { icon: Phone, label: "24/7 support for customers & sellers" },
  { icon: Asterisk, label: "Quick & easy onboarding" },
]

export type BuildingTone = "light" | "white" | "blue"

export interface Building {
  x: number
  width: number
  height: number
  cols: number
  rows: number
  tone: BuildingTone
}

/** The skyline along the hero's road, in the design's 1440px-wide coordinates. */
export const SKYLINE: Building[] = [
  { x: 0, width: 96, height: 94, cols: 3, rows: 3, tone: "light" },
  { x: 104, width: 132, height: 138, cols: 4, rows: 4, tone: "light" },
  { x: 245, width: 110, height: 68, cols: 3, rows: 2, tone: "blue" },
  { x: 363, width: 146, height: 118, cols: 5, rows: 4, tone: "white" },
  { x: 518, width: 123, height: 82, cols: 4, rows: 2, tone: "white" },
  { x: 650, width: 100, height: 148, cols: 3, rows: 5, tone: "light" },
  { x: 760, width: 136, height: 98, cols: 4, rows: 3, tone: "light" },
  { x: 905, width: 114, height: 72, cols: 3, rows: 2, tone: "blue" },
  { x: 1028, width: 151, height: 128, cols: 5, rows: 4, tone: "white" },
  { x: 1188, width: 128, height: 88, cols: 4, rows: 3, tone: "white" },
  { x: 1325, width: 105, height: 114, cols: 3, rows: 4, tone: "light" },
]
