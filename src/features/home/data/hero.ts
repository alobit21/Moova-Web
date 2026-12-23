import { Bike, Check, type LucideIcon } from "lucide-react"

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
    body: "Salvatory Y. (MC 124) is bringing your order. Track: moovaafrika.com",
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
