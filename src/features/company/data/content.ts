import { Bike, Box, ChartNoAxesColumn, Link2, ShieldCheck, Trophy, type LucideIcon } from "lucide-react"
import rodgerPhoto from "@/assets/images/founder/Rodger Mbara.png"
import salvatoryPhoto from "@/assets/images/founder/salva.png"

export interface Founder {
  name: string
  role: string
  photo: string
}

export const SALVATORY: Founder = { name: "Salvatory Njechele", role: "Co-founder & CSPO", photo: salvatoryPhoto }
export const RODGER: Founder = { name: "Rodger Mbara", role: "Co-founder & CMO", photo: rodgerPhoto }

export const FOUNDERS: Founder[] = [SALVATORY, RODGER]

/** Salvatory's story, as the founder's card tells it. */
export const FOUNDER_STORY = {
  quote: '"We spent 10–15 minutes just trying to find a nearby driver for each delivery."',
  paragraphs: [
    "In 2020, during the COVID-19 pandemic, I joined my mother in running her small shop in Makumbusho, Dar es Salaam. At that time, many people preferred to buy online through social media pages, where businesses advertised their products.",
    "We gained customers through these channels, but fulfilling orders was a challenge. We often spent 10–15 minutes just trying to find a nearby driver for each delivery. Just like it was for us, many small businesses across Africa struggle with managing deliveries, leading to inefficiencies, delays and poor customer experiences.",
    "Today, my co-founder and I are building Moova, a digital product that enables small online businesses to manage customer orders from start to finish, connect with nearby drivers, optimise delivery routes, and deliver a more reliable experience.",
  ],
  place: "Makumbusho, Dar es Salaam · 2020",
}

export const EV_POINTS = [
  "Cost per bike: ~TZS 105,000 → TZS 30,000 a month",
  "Up to 150 km per day on one bike",
  "A single charge lasts up to 3 days",
]

export const BETA_STATS = [
  { value: "50+", label: "Online-first merchants onboarded" },
  { value: "200+", label: "Deliveries completed" },
  { value: "TZS 700K+", label: "Revenue generated" },
]

export type ValueShape = "circle" | "tile" | "star" | "triangle" | "arch"

export interface CompanyValue {
  title: string
  description: string
  shape: ValueShape
  /** Tailwind background class */
  tone: string
}

export const VALUES: CompanyValue[] = [
  {
    title: "Trust first",
    description: "Every feature must make a buyer more confident or a seller more credible.",
    shape: "circle",
    tone: "bg-surface-merchant",
  },
  {
    title: "People before packages",
    description: "Every delivery carries someone's business, income and peace of mind.",
    shape: "tile",
    tone: "bg-surface-buyer",
  },
  {
    title: "Dignity of opportunity",
    description: "Riders deserve access to work, visible progress and recognition.",
    shape: "star",
    tone: "bg-surface-rider",
  },
  {
    title: "Build for Africa",
    description: "We start from everyday realities in our markets, then build for the world.",
    shape: "triangle",
    tone: "bg-feed-pink",
  },
  {
    title: "Move sustainably",
    description: "Electric fleets and strong unit economics, not growth at any cost.",
    shape: "arch",
    tone: "bg-feed-lilac",
  },
]

export interface EcosystemProduct {
  icon: LucideIcon
  name: string
  description: string
  /** Tailwind background class */
  tone: string
}

export const ECOSYSTEM: EcosystemProduct[] = [
  {
    icon: Box,
    name: "Moova Merchant",
    description: "Deliveries, customers and sales for online sellers.",
    tone: "bg-surface-merchant",
  },
  {
    icon: Bike,
    name: "Moova Driver",
    description: "Delivery requests, earnings and growth for riders.",
    tone: "bg-surface-rider",
  },
  {
    icon: ShieldCheck,
    name: "Moova Verified",
    description: "Authentic reviews from completed deliveries.",
    tone: "bg-surface-buyer",
  },
  {
    icon: Trophy,
    name: "Michezo Hub",
    description: "Points, levels and prize pools for riders.",
    tone: "bg-surface-rider",
  },
  {
    icon: ChartNoAxesColumn,
    name: "Smart Sale Capture",
    description: "Sales records that make small businesses visible.",
    tone: "bg-feed-lilac",
  },
  {
    icon: Link2,
    name: "Treelink & Shop Link",
    description: "A digital business identity buyers can trust.",
    tone: "bg-feed-pink",
  },
]

export interface PartnerLogo {
  name: string
  logo: string
}

/** Backers and partners. The section stays hidden until their logos are added here. */
export const PARTNERS: PartnerLogo[] = []
