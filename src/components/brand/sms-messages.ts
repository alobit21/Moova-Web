import { Bike, Check, MapPin, Package, ShieldCheck, type LucideIcon } from "lucide-react"

/** One of the SMS updates Moova sends the buyer. */
export interface SmsMessage {
  title: string
  time: string
  text: string
  icon: LucideIcon
  /** Tailwind classes for the icon's disc */
  iconTone: string
}

/** The design's example parcel. */
export const EXAMPLE_NUMBER = "MOV-20260103-DNZ"

export const SMS_MESSAGES = {
  created: {
    title: "Order created",
    time: "09:30",
    text: "Hi! We've received your order from Mwanga_Shop. Item: Bags. Delivery: TZS 3,000.",
    icon: Package,
    iconTone: "bg-brand-primary text-white",
  },
  assigned: {
    title: "Driver assigned",
    time: "09:34",
    text: "Good news! Salvatory Y. will deliver your order. Plate: MC 124.",
    icon: Bike,
    iconTone: "bg-reward text-ink",
  },
  pickedUp: {
    title: "Picked up",
    time: "09:52",
    text: "Your order has been picked up and is on its way to you.",
    icon: Check,
    iconTone: "bg-energy text-white",
  },
  onTheWay: {
    title: "On the way",
    time: "10:05",
    text: `Your order will arrive soon. Track it live: moovaafrika.com/t/${EXAMPLE_NUMBER}`,
    icon: MapPin,
    iconTone: "bg-action text-white",
  },
  delivered: {
    title: "Delivered",
    time: "10:21",
    text: "Delivered to Goba Njia Nne. Thank you for trusting Moova!",
    icon: ShieldCheck,
    iconTone: "bg-trust text-white",
  },
} satisfies Record<string, SmsMessage>
