import { Bike, MapPin, Users, type LucideIcon } from "lucide-react"
import merchantHome from "@/assets/images/moova pngs/Merchant home.png"
import myCustomers from "@/assets/images/moova pngs/My customers.png"
import smartSales from "@/assets/images/moova pngs/Smart sales.png"
import ronaVideo from "@/assets/images/social post/rona.mp4"
import tulizaVideo from "@/assets/images/social post/tuliza.mp4"
import ronaPoster from "@/assets/images/stories/rona-poster.webp"
import tulizaPoster from "@/assets/images/stories/tuliza-poster.webp"
import tulizaSmartSales from "@/assets/images/stories/tuliza-smart-sales.webp"
import type { VideoClip } from "@/components/brand/VideoLightbox"

/** The page's sections that its buttons, topics and tool cards lead to. */
export const STORY_SECTIONS = {
  featured: "featured-story",
  more: "seller-stories",
  rona: "rona-shop",
  smartSales: "smart-sales",
  join: "become-a-seller",
} as const

/** A seller's filmed interview. */
export type StoryVideo = VideoClip

export const TULIZA_VIDEO: StoryVideo = { src: tulizaVideo, title: "Tuliza Ngozi interview" }
export const RONA_VIDEO: StoryVideo = { src: ronaVideo, title: "Rona Shop interview" }

/** The picture of a story: the still of its video, or a photo when it has not been filmed. */
export interface StoryPicture {
  src: string
  alt: string
  /** Which part stays in view when the picture is cropped (CSS object-position) */
  focus: string
  /** Undefined for a photo: it looks like the videos around it, but does not play. */
  video?: StoryVideo
}

export const TULIZA_PICTURE: StoryPicture = {
  src: tulizaPoster,
  alt: "Tuliza Ngozi in front of her skincare shelves",
  focus: "50% 24%",
  video: TULIZA_VIDEO,
}
export const RONA_PICTURE: StoryPicture = {
  src: ronaPoster,
  alt: "Rona Shop's owner at her table with a product",
  focus: "50% 45%",
  video: RONA_VIDEO,
}
export const SMART_SALES_PICTURE: StoryPicture = {
  src: tulizaSmartSales,
  alt: "Tuliza Ngozi going through her sales on a tablet with a man beside her",
  focus: "50% 70%",
}

/** The three tilted cards of the hero, left to right. */
export const HERO_CARDS = [
  { picture: TULIZA_PICTURE, name: "Tuliza Ngozi", topic: "Delivery operations", place: "md:mt-[58px] md:rotate-5" },
  { picture: RONA_PICTURE, name: "Rona Shop", topic: "Delivery management", place: "md:-rotate-2" },
  { picture: SMART_SALES_PICTURE, name: "Tuliza Ngozi", topic: "Customer growth · Smart Sales", place: "md:mt-[42px] md:-rotate-5" },
]

/** The topics under the hero: each leads to its story. */
export const STORY_TOPICS = [
  { label: "All seller stories", section: STORY_SECTIONS.more },
  { label: "Delivery operations", section: STORY_SECTIONS.featured },
  { label: "Delivery management", section: STORY_SECTIONS.rona },
  { label: "Customer growth", section: STORY_SECTIONS.smartSales },
]

export interface SellerStory {
  picture: StoryPicture
  topic: string
  topicTone: string
  name: string
  role: string
  title: string
  description: string
  action: string
  video: StoryVideo
  /** Tailwind background class */
  tone: string
}

export const MORE_STORIES: SellerStory[] = [
  {
    picture: RONA_PICTURE,
    topic: "Delivery management",
    topicTone: "text-ink",
    name: "Rona Shop",
    role: "Online shop · High order volume",
    title: "Five orders in 20 minutes. But where were all the drivers?",
    description: "Rona Shop could prepare several orders fast, but tracking each driver by phone left customers asking where their orders were.",
    action: "Watch their story",
    video: RONA_VIDEO,
    tone: "bg-feed-lilac",
  },
  {
    picture: SMART_SALES_PICTURE,
    topic: "Customer growth · Smart Sales",
    topicTone: "text-trust-strong",
    name: "Tuliza Ngozi",
    role: "Cosmetics & skincare seller",
    title: "From selling skincare products to understanding the people who buy them.",
    description: "Discover how Moova Smart Sales helps Tuliza understand her customers, follow up on their progress, and build relationships that bring customers back.",
    action: "Watch her story",
    video: TULIZA_VIDEO,
    tone: "bg-surface-buyer",
  },
]

/** What an order's status looks like on the Rona Shop board. */
const STATUS = {
  packed: { label: "Packed · needs a driver", tone: "bg-white text-ink" },
  calling: { label: "Calling the driver…", tone: "bg-feed-pink text-ink" },
  noAnswer: { label: "No answer", tone: "bg-feed-pink text-ink" },
  assigned: { label: "Driver assigned", tone: "bg-surface-merchant-strong text-brand-primary" },
  pickedUp: { label: "Picked up", tone: "bg-reward text-ink" },
  onTheWay: { label: "On the way", tone: "bg-reward text-ink" },
  delivered: { label: "Delivered", tone: "bg-surface-buyer text-trust-strong" },
} as const

export type BoardColumn = "orders" | "customers" | "moova"

export interface StoryChapter {
  /** The chapter's name on its button */
  label: string
  text: string
  /** The status of orders 01 to 05 */
  orders: (typeof STATUS)[keyof typeof STATUS][]
  messagesTitle: string
  messages: string[]
  /** The columns the chapter is about; the others fade back. */
  focus: BoardColumn[]
  /** On phones the board shows one column at a time. */
  phoneColumn: BoardColumn
}

const QUESTIONS = {
  messagesTitle: "What customers kept asking",
  messages: ["Where is your driver?", "I have been calling, but he isn’t answering.", "How can I know the status of my order?"],
}

export const RONA_CHAPTERS: StoryChapter[] = [
  {
    label: "The order rush",
    text: "Chapter 01 · The order rush. Rona Shop can prepare five orders in 10–20 minutes. Then every order needs its own driver, and its own phone call.",
    orders: [STATUS.packed, STATUS.packed, STATUS.packed, STATUS.packed, STATUS.packed],
    ...QUESTIONS,
    focus: ["orders"],
    phoneColumn: "orders",
  },
  {
    label: "The communication problem",
    text: "Chapter 02 · The communication problem. Drivers on the road could not answer calls, so customers kept asking the shop for updates it did not have.",
    orders: [STATUS.calling, STATUS.noAnswer, STATUS.calling, STATUS.packed, STATUS.packed],
    ...QUESTIONS,
    focus: ["customers"],
    phoneColumn: "customers",
  },
  {
    label: "Managing deliveries",
    text: "Chapter 03 · Managing deliveries with Moova. Rona Shop creates each delivery in one place, and Moova assigns a nearby driver to every order.",
    orders: [STATUS.assigned, STATUS.assigned, STATUS.assigned, STATUS.assigned, STATUS.assigned],
    ...QUESTIONS,
    focus: ["moova"],
    phoneColumn: "moova",
  },
  {
    label: "Better visibility",
    text: "Chapter 04 · Better delivery visibility. Every order shows its live status, and customers get SMS updates without calling the shop.",
    orders: [STATUS.delivered, STATUS.onTheWay, STATUS.pickedUp, STATUS.assigned, STATUS.assigned],
    messagesTitle: "What customers get now",
    messages: ["SMS · Your Moova driver has picked up your order.", "SMS · Track your delivery live with your MOV- link.", "SMS · Your order has been delivered."],
    focus: ["orders", "customers", "moova"],
    phoneColumn: "customers",
  },
]

/** The live updates in the board's "With Moova" column. */
export const MOOVA_UPDATES = [
  { title: "Order 01 · Driver assigned", text: "A nearby driver is heading to Rona Shop.", tone: "bg-surface-merchant" },
  { title: "Order 02 · Picked up", text: "On the way to the customer.", tone: "bg-surface-merchant" },
  { title: "Order 03 · Delivered", text: "Customer notified by SMS.", tone: "bg-surface-buyer" },
]

/** What Smart Sales keeps about each customer, in order. */
export const SMART_SALES_POINTS = [
  { label: "Customer profile", dot: "bg-trust" },
  { label: "Purchase history", dot: "bg-surface-merchant-strong" },
  { label: "Skincare concerns", dot: "bg-feed-pink" },
  { label: "Follow-up reminder", dot: "bg-reward" },
  { label: "Customer feedback", dot: "bg-feed-lilac" },
  { label: "Repeat purchase", dot: "bg-trust" },
]

/** The three app screens, each with the note pinned over it. */
export const SMART_SALES_SCREENS = [
  {
    screen: myCustomers,
    screenAlt: "My Customers in the Moova Merchant app",
    title: "Customer profile & history",
    tag: "Smart Sales",
    text: "Who bought, what they bought and their skincare concern.",
    iconTone: "bg-surface-merchant",
    place: "md:mt-[60px]",
    noteTop: 211,
    noteTilt: "rotate-2",
  },
  {
    screen: smartSales,
    screenAlt: "The Sales page of the Moova Merchant app",
    title: "Follow-up reminder",
    tag: "Reminder",
    text: "“3 weeks since her serum purchase. Ask how it’s working.”",
    iconTone: "bg-surface-rider",
    place: "",
    noteTop: 244,
    noteTilt: "-rotate-2",
  },
  {
    screen: merchantHome,
    screenAlt: "The home page of the Moova Merchant app",
    title: "Repeat purchase",
    tag: "Smart Sales",
    text: "Remind customers when it’s time to reorder.",
    iconTone: "bg-surface-merchant",
    place: "md:mt-[60px]",
    noteTop: 211,
    noteTilt: "rotate-2",
  },
]

export interface StoryTool {
  icon: LucideIcon
  title: string
  description: string
  action: string
  section: string
  /** Tailwind background class */
  tone: string
}

export const STORY_TOOLS: StoryTool[] = [
  {
    icon: Bike,
    title: "Create deliveries, reach nearby drivers",
    description: "Create an order in the app and a nearby driver comes to your shop. No more leaving your live to find one.",
    action: "Tuliza’s delivery story",
    section: STORY_SECTIONS.featured,
    tone: "bg-surface-merchant",
  },
  {
    icon: MapPin,
    title: "See every delivery in one place",
    description: "Follow each order from pickup to doorstep, so you can answer “where is my order?” in seconds.",
    action: "Rona Shop’s story",
    section: STORY_SECTIONS.rona,
    tone: "bg-feed-lilac",
  },
  {
    icon: Users,
    title: "Smart Sales for repeat customers",
    description: "Customer profiles, purchase history, follow-up reminders and feedback, all in one place.",
    action: "Tuliza’s Smart Sales story",
    section: STORY_SECTIONS.smartSales,
    tone: "bg-surface-buyer",
  },
]
