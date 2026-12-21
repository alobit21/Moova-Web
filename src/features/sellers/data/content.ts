import { Bike, MessageSquare, Repeat, type LucideIcon } from "lucide-react"
import type { Faq } from "@/components/sections/FaqSection"
import type { Testimonial } from "@/components/sections/TestimonialsSection"

/** What a Moova Link shows buyers (the Moova Link section's checklist). */
export const MOOVA_LINK_POINTS = [
  "Verified Purchase reviews, collected automatically",
  "On-time rate and delivery count every buyer can see",
  "One Moova Link for your Instagram, TikTok and Facebook bio",
]

/** A card of "Built for the way you already sell.". */
export interface SellerTool {
  icon: LucideIcon
  title: string
  description: string
  /** Tailwind background class */
  tone: string
  /** Undefined until the page it leads to exists: the card then shows "Learn more" without a link. */
  href: string | undefined
}

export const SELLER_TOOLS: SellerTool[] = [
  {
    icon: Bike,
    title: "Boda Wangu",
    description: "Already work with a rider you trust? Invite them by SMS and manage them in Moova.",
    tone: "bg-surface-rider",
    /* The Boda Wangu section of the Riders page */
    href: "/riders#boda-wangu",
  },
  {
    icon: Repeat,
    title: "Reorder in 1 tap",
    description: "Regular customers and routes, pre-filled from last time.",
    tone: "bg-feed-lilac",
    /* The "Get rated. Reorder in 1 tap." card of the features rail */
    href: "#features",
  },
  {
    icon: MessageSquare,
    title: "SMS reminders",
    description: "Know who hasn't come back. Send an SMS reminder in one tap.",
    tone: "bg-surface-buyer",
    href: undefined,
  },
]

export const SELLER_TESTIMONIALS: Testimonial[] = [
  {
    quote: "With Moova, I don't stop what I'm doing to manage deliveries. Their riders come straight to my shop.",
    name: "Tuliza Ngozi",
    initials: "TN",
    role: "Skincare · Instagram",
  },
  {
    quote: "My customers know exactly what's happening with their orders. That gives them confidence to buy again.",
    name: "Rona Shop",
    initials: "RS",
    role: "Fashion · Instagram",
  },
  {
    quote: "I can manage 20+ deliveries a day without losing my mind.",
    name: "SeaMoss Zanzibar",
    initials: "SZ",
    role: "Wellness · TikTok",
  },
]

/** The seller FAQs; the first one starts open, as in the design. */
export const SELLER_FAQS: Faq[] = [
  {
    question: "How do I start selling with Moova?",
    answer:
      "Download Moova Merchant, sign up with your phone number, add your shop and create your first delivery. Use WELCOME1 and it is free.",
  },
  {
    question: "Can I use my own rider?",
    answer: "Yes. Invite riders you trust with Boda Wangu. They join by SMS.",
  },
  {
    question: "Do my customers need an app?",
    answer: "No. They get WhatsApp/SMS updates with a tracking link.",
  },
  {
    question: "What does it cost?",
    answer: "Moova is free to start. Delivery fees are shown before you confirm. Premium tools are coming soon.",
  },
  {
    question: "What if a parcel is damaged or lost?",
    answer: "Every delivery has proof of pickup and drop-off. Contact support and we resolve it with you.",
  },
]
