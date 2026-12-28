import buyerRateDelivery from "@/assets/images/moova pngs/Buyer rate delivery.png"
import buyerReviewThanks from "@/assets/images/moova pngs/Buyer review thanks.png"
import orderDelivered from "@/assets/images/moova pngs/Order delivered.png"
import { EXAMPLE_NUMBER, SMS_MESSAGES, SMS_MESSAGES_SW, type SmsMessage } from "@/components/brand/sms-messages"
import type { Faq } from "@/components/sections/FaqSection"

/** The four updates of "No app needed.", in the languages the SMS come in. */
export const SMS_LANGUAGES: { label: string; messages: SmsMessage[] }[] = [
  {
    label: "Kiswahili",
    messages: [SMS_MESSAGES_SW.created, SMS_MESSAGES_SW.assigned, SMS_MESSAGES_SW.pickedUp, SMS_MESSAGES_SW.delivered],
  },
  {
    label: "English",
    messages: [SMS_MESSAGES.created, SMS_MESSAGES.assigned, SMS_MESSAGES.pickedUp, SMS_MESSAGES.delivered],
  },
]

export const SMS_PROMISES = [
  "Works on every phone.",
  "A live tracking link in every message.",
  "The shop’s name on every update, so buyers know who it is.",
]

/** What happens after the parcel arrives: "Delivered. Confirmed. Rated.". */
export const DOORSTEP_STEPS = [
  {
    screen: orderDelivered,
    screenAlt: "Order Delivered, with stars to rate the delivery",
    title: "Delivery confirmed",
    description: "The moment the rider hands it over, the buyer gets an SMS. No more “did it arrive?” calls.",
    tilt: "rotate-3",
    badgeTone: "bg-surface-buyer",
  },
  {
    screen: buyerRateDelivery,
    screenAlt: "How was your shopping experience, with five stars to tap and a note",
    title: "Rate the delivery",
    description: "One tap from the SMS link. No app and no account, just stars and a short note.",
    tilt: "",
    badgeTone: "bg-reward",
  },
  {
    screen: buyerReviewThanks,
    screenAlt: "Thank you for sharing your experience: the review is submitted",
    title: "Help the next buyer",
    description: "The review joins the shop’s Moova profile, so the next buyer knows who to trust.",
    tilt: "-rotate-3",
    badgeTone: "bg-feed-pink",
  },
]

export const TRACKING_FAQS: Faq[] = [
  {
    question: "Where is my tracking number?",
    answer: `In the SMS from MOOVA. It starts with MOV-, for example ${EXAMPLE_NUMBER}. You can also tap the link in that SMS.`,
  },
  {
    question: "Do I need the Moova app to track?",
    answer: "No. Tracking works in any browser and through SMS updates. Nothing to download, no account.",
  },
  {
    question: "What does each status mean?",
    answer: "Order created, driver assigned, picked up, on the way and delivered. Each change also sends you an SMS.",
  },
  {
    question: "The rider can’t find me. What do I do?",
    answer: "Tap Call rider on the tracking page, or share your location with the rider by SMS.",
  },
  {
    question: "I sell online. Can my buyers get this too?",
    answer: "Yes. Every delivery you create in Moova comes with this tracking page and SMS updates for your buyer.",
  },
]
