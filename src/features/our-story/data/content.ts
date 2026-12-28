import createDelivery from "@/assets/images/moova pngs/Create delivery.png"
import dashboard from "@/assets/images/moova pngs/Dashboard.png"
import shopCategory from "@/assets/images/moova pngs/Shop category.png"
import designReview from "@/assets/images/our-story/design-review.webp"
import luiStyles from "@/assets/images/our-story/lui-styles.webp"
import luminaDelivery from "@/assets/images/our-story/lumina-delivery.webp"
import printedFlows from "@/assets/images/our-story/printed-flows.webp"
import productVideo from "@/assets/images/our-story/product-video.webp"
import prototypeHome from "@/assets/images/our-story/prototype-home.webp"
import prototypeSignIn from "@/assets/images/our-story/prototype-sign-in.webp"
import prototypeSplash from "@/assets/images/our-story/prototype-splash.webp"
import riderOnTheRoad from "@/assets/images/our-story/rider-on-the-road.webp"
import teamToday from "@/assets/images/our-story/team-today.webp"
import team from "@/assets/images/our-story/team.webp"
import ronaVideo from "@/assets/images/social post/rona.mp4"
import tulizaVideo from "@/assets/images/social post/tuliza.mp4"
import postedVideo from "@/assets/images/stories/posted video.mp4"
import ronaPoster from "@/assets/images/stories/rona-poster.webp"
import tulizaPoster from "@/assets/images/stories/tuliza-poster.webp"
import tulizaVisit from "@/assets/images/stories/tuliza-smart-sales.webp"
import type { VideoClip } from "@/components/brand/VideoLightbox"

/** Where "Start the story" leads. */
export const JOURNEY_ID = "journey"

export interface Picture {
  src: string
  alt: string
  /** Which part stays in view when the picture is cropped (CSS object-position) */
  focus?: string
}

const TEAM: Picture = { src: team, alt: "Three members of the Moova team" }
const TEAM_TODAY: Picture = { src: teamToday, alt: "The Moova team in the office" }
const HOME_SCREEN: Picture = { src: prototypeHome, alt: "The home screen of the first Moova prototype" }
const SPLASH: Picture = { src: prototypeSplash, alt: "The splash screen of the first Moova prototype" }
const PRINTED_FLOWS: Picture = { src: printedFlows, alt: "Printed app screens spread over a table", focus: "50% 45%" }
const DESIGN_REVIEW: Picture = { src: designReview, alt: "Two teammates going through printed app screens", focus: "50% 45%" }
const LUMINA: Picture = { src: luminaDelivery, alt: "A Moova rider delivering a parcel at Lumina", focus: "50% 32%" }
const LUI_STYLES: Picture = { src: luiStyles, alt: "Moova with the owner of Lui Styles in the shop", focus: "50% 45%" }
const TULIZA_VISIT: Picture = { src: tulizaVisit, alt: "Moova visiting Tuliza Ngozi", focus: "50% 72%" }

/** The film strip behind the hero's cards, in order. */
export const FILM_FRAMES: { picture: Picture; caption: string }[] = [
  { picture: SPLASH, caption: "2023 · first prototype" },
  { picture: DESIGN_REVIEW, caption: "2024 · testing Version B" },
  { picture: LUMINA, caption: "2025 · delivering for Lumina" },
  { picture: LUI_STYLES, caption: "2026 · 250+ shops" },
  { picture: TEAM_TODAY, caption: "The team today" },
  { picture: TULIZA_VISIT, caption: "Merchant visit · Tuliza Ngozi" },
]

/** The pictures hanging over the film strip. */
export const HERO_PICTURES = { team: TEAM, home: HOME_SCREEN, printedFlows: PRINTED_FLOWS }

/** How far a piece slides in when its year opens: the nearer it is, the further it travels. */
export type Depth = "back" | "front" | "phone"

interface Placed {
  /** The piece's centre on the 1440 x 960 stage, and its size, in px */
  x: number
  y: number
  width: number
  height: number
  /** Degrees */
  tilt?: number
  depth: Depth
}

/** One piece of a year's collage. */
export type CollagePiece = Placed &
  (
    | { kind: "polaroid"; picture: Picture; caption: string }
    | { kind: "photo"; picture: Picture; caption: string; video?: VideoClip }
    | { kind: "phone"; picture: Picture; caption: string; faded?: boolean; video?: VideoClip }
    | { kind: "note"; text: string; shape: "strip" | "pill" | "badge" }
  )

export interface YearChapter {
  year: string
  label: string
  title: string
  headline: string
  story: string
  milestones: string[]
  /** Tailwind background class */
  tone: string
  /** White text, on the blue years */
  dark: boolean
  /** The giant year behind the text */
  bigYear: { x: number; y: number; className: string }
  stat?: { value: string; caption: string }
  collage: CollagePiece[]
  /** Shown when the year's button is hovered */
  preview: Picture
}

export const YEAR_CHAPTERS: YearChapter[] = [
  {
    year: "2023",
    label: "Chapter 01 · The beginning",
    title: "2023 — The beginning of the journey",
    headline: "Before the product, there was a problem we wanted to solve.",
    story:
      "We turned the original idea into something real: a first prototype, early tests, and honest feedback from online sellers about what they actually needed.",
    milestones: [
      "Prototype development",
      "Initial concept launch",
      "Product testing",
      "Early user feedback",
      "Learning from first experiences",
    ],
    tone: "bg-surface-muted",
    dark: false,
    bigYear: { x: 40, y: 590, className: "text-transparent opacity-35 [-webkit-text-stroke:3px_var(--color-ink)]" },
    collage: [
      { kind: "polaroid", picture: SPLASH, caption: "Prototype · splash screen", x: 872, y: 356, width: 298, height: 338, tilt: 6, depth: "back" },
      {
        kind: "polaroid",
        picture: { src: prototypeSignIn, alt: "The sign in screen of the first Moova prototype", focus: "50% 50%" },
        caption: "Prototype · sign in",
        x: 1192,
        y: 357,
        width: 259,
        height: 298,
        tilt: -5,
        depth: "back",
      },
      { kind: "phone", picture: HOME_SCREEN, caption: "First prototype", x: 1244, y: 697, width: 182, height: 370, tilt: -7, depth: "phone" },
      {
        kind: "polaroid",
        picture: { ...HOME_SCREEN, focus: "50% 24%" },
        caption: "Prototype · first tracking screen",
        x: 909,
        y: 706,
        width: 248,
        height: 198,
        tilt: 3,
        depth: "front",
      },
      {
        kind: "note",
        text: "First prototype · testing the idea with real sellers",
        shape: "strip",
        x: 940,
        y: 874,
        width: 398,
        height: 44,
        tilt: 2,
        depth: "front",
      },
    ],
    preview: SPLASH,
  },
  {
    year: "2024",
    label: "Chapter 02 · Learning & refinement",
    title: "2024 — Learning, testing, and building better",
    headline: "We were not just building features. We were learning what businesses needed.",
    story:
      "A year of iteration: UI/UX improvements, refining the experience, testing Version B, and listening closely to sellers to find what still wasn’t working.",
    milestones: [
      "UI/UX enhancements",
      "Experience improvements",
      "Testing Version B",
      "Continued user feedback",
      "Refinement & iteration",
    ],
    tone: "bg-surface-merchant",
    dark: false,
    bigYear: { x: 60, y: 600, className: "text-surface-merchant-strong" },
    collage: [
      { kind: "photo", picture: DESIGN_REVIEW, caption: "Design review session", x: 885, y: 265, width: 330, height: 230, depth: "back" },
      { kind: "photo", picture: PRINTED_FLOWS, caption: "Printed flows · Version B", x: 1235, y: 265, width: 330, height: 230, depth: "back" },
      {
        kind: "phone",
        picture: { src: shopCategory, alt: "The shop setup screen in Version A of the app" },
        caption: "Version A",
        x: 825,
        y: 662,
        width: 170,
        height: 353,
        depth: "phone",
        faded: true,
      },
      {
        kind: "phone",
        picture: { src: createDelivery, alt: "Create delivery in Version B of the app" },
        caption: "Version B",
        x: 1060,
        y: 636,
        width: 201,
        height: 416,
        depth: "phone",
      },
      { kind: "note", text: "Version A → Version B", shape: "pill", x: 834, y: 442, width: 209, height: 44, depth: "front" },
    ],
    preview: DESIGN_REVIEW,
  },
  {
    year: "2025",
    label: "Chapter 03 · Launch & partnerships",
    title: "2025 — From building to launching",
    headline: "After years of building, we were ready to move into the market.",
    story:
      "Moova went from a product in development to an active business: launching to the market, onboarding merchants and building strategic partnerships across the ecosystem.",
    milestones: [
      "Product launch",
      "Market introduction",
      "Strategic partnerships",
      "Business development",
      "Expanding the ecosystem",
    ],
    tone: "bg-action",
    dark: true,
    bigYear: { x: 700, y: 590, className: "text-brand-primary" },
    collage: [
      {
        kind: "photo",
        picture: { src: tulizaPoster, alt: "Tuliza Ngozi in front of her skincare shelves", focus: "50% 24%" },
        caption: "Tuliza Ngozi · seller interview",
        video: { src: tulizaVideo, title: "Tuliza Ngozi seller interview" },
        x: 855,
        y: 305,
        width: 270,
        height: 330,
        depth: "back",
      },
      {
        kind: "photo",
        picture: { src: ronaPoster, alt: "Rona Shop's owner at her table with a product", focus: "50% 45%" },
        caption: "Rona Shop · seller interview",
        video: { src: ronaVideo, title: "Rona Shop seller interview" },
        x: 1129,
        y: 335,
        width: 250,
        height: 330,
        depth: "back",
      },
      { kind: "photo", picture: LUMINA, caption: "Moova rider · delivery at Lumina", x: 865, y: 717, width: 296, height: 216, tilt: 3, depth: "back" },
      {
        kind: "photo",
        picture: { src: riderOnTheRoad, alt: "A Moova rider sitting on his Moova motorbike", focus: "50% 40%" },
        caption: "Moova rider on the road",
        x: 1217,
        y: 715,
        width: 298,
        height: 218,
        tilt: -3,
        depth: "front",
      },
      {
        kind: "phone",
        picture: { src: productVideo, alt: "The opening of the Moova product video" },
        caption: "Product video",
        video: { src: postedVideo, title: "Moova product video" },
        x: 1301,
        y: 437,
        width: 187,
        height: 390,
        tilt: -5,
        depth: "phone",
      },
      { kind: "note", text: "We’re live", shape: "badge", x: 745, y: 183, width: 128, height: 128, tilt: 6, depth: "front" },
    ],
    preview: { src: tulizaPoster, alt: "", focus: "50% 24%" },
  },
  {
    year: "2026",
    label: "Chapter 04 · Growth through experience",
    title: "2026 — Growing through real-world experience",
    headline: "250+ shops later, we are still learning what it takes to help businesses grow.",
    story:
      "Working with real businesses every day has deepened our understanding of delivery operations, customer trust and customer relationships, and keeps shaping the platform.",
    milestones: [
      "Working with 250+ shops",
      "Deeper understanding of seller challenges",
      "Continuous product improvement",
      "Growing merchant relationships",
      "Delivery & customer management insight",
    ],
    tone: "bg-brand-primary",
    dark: true,
    bigYear: { x: 40, y: 560, className: "text-ink" },
    stat: { value: "250+", caption: "shops working with Moova today" },
    collage: [
      { kind: "photo", picture: TEAM_TODAY, caption: "The Moova team · 2026", x: 847, y: 535, width: 309, height: 209, tilt: 3, depth: "back" },
      { kind: "photo", picture: TULIZA_VISIT, caption: "Visiting Tuliza Ngozi", x: 1155, y: 707, width: 232, height: 290, tilt: -3, depth: "back" },
      { kind: "photo", picture: TEAM, caption: "Builders behind Moova", x: 868, y: 757, width: 294, height: 197, tilt: -2, depth: "front" },
      { kind: "photo", picture: LUI_STYLES, caption: "At Lui Styles", x: 1343, y: 728, width: 156, height: 233, tilt: 4, depth: "front" },
      {
        kind: "phone",
        picture: { src: dashboard, alt: "The delivery overview in the Moova Merchant app" },
        caption: "Moova today",
        x: 1304,
        y: 301,
        width: 180,
        height: 372,
        tilt: -4,
        depth: "phone",
      },
    ],
    preview: TEAM_TODAY,
  },
]
