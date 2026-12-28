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

/** The same updates in Kiswahili. */
export const SMS_MESSAGES_SW = {
  created: {
    ...SMS_MESSAGES.created,
    title: "Oda imetengenezwa",
    text: "Tumepokea oda yako kutoka Mwanga_Shop. Gharama ya usafirishaji: TZS 3,000.",
  },
  assigned: {
    ...SMS_MESSAGES.assigned,
    title: "Dereva amechaguliwa",
    text: "Habari njema! Salvatory Y. atafikisha oda yako. Pikipiki: MC 124.",
  },
  pickedUp: {
    ...SMS_MESSAGES.pickedUp,
    title: "Bidhaa imechukuliwa",
    text: "Oda yako imechukuliwa na sasa iko njiani kuja kwako. Fuatilia: moovaafrika.com",
  },
  delivered: {
    ...SMS_MESSAGES.delivered,
    title: "Imefika",
    text: "Oda yako imefikishwa Goba Njia Nne. Asante kwa kununua kutoka Mwanga_Shop!",
  },
} satisfies Record<string, SmsMessage>
