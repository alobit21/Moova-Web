import tiktokPost from "@/assets/images/social post/tiktok.png"
import instagramPost from "@/assets/images/social post/tiktok2.png"
import whatsappChat from "@/assets/images/social post/ViewSellerView.png"

/*
 * The hero is drawn on a 1440 x 1002 stage (the design from just under the announcement bar to the
 * chips). Every position below is in that stage's pixels.
 */
export const STAGE = { width: 1440, height: 1002 } as const

/** A screenshot placed in the scene, tilted as in the design. */
export interface ScenePost {
  src: string
  alt: string
  left: number
  top: number
  width: number
  rotate: number
}

export const SCENE_POSTS: ScenePost[] = [
  { src: tiktokPost, alt: "Mwanga Shop's TikTok post of an Ankara wrap dress", left: 92, top: 138, width: 232, rotate: -6 },
  { src: instagramPost, alt: "The same dress posted on Instagram by mwanga_shop", left: 1135, top: 116, width: 210, rotate: 5 },
  { src: whatsappChat, alt: "WhatsApp chat with Asha closing the order and sharing the tracking link", left: 1086, top: 578, width: 266, rotate: -3 },
]

/** The four numbered steps the scene walks through. */
export interface SceneStep {
  label: string
  left: number
  top: number
}

export const SCENE_STEPS: SceneStep[] = [
  { label: "Post your product", left: 60, top: 108 },
  { label: "Buyers DM you", left: 70, top: 562 },
  { label: "Close on WhatsApp", left: 1040, top: 548 },
  { label: "Moova delivers", left: 792, top: 736 },
]

/** A buyer's message arriving from a social platform. */
export interface SceneMessage {
  /** The avatar letter. The design shows "A" on both cards. */
  initial: string
  name: string
  platform: string
  /** Tailwind classes for the platform tag */
  platformTone: string
  text: string
  left: number
  top: number
}

export const SCENE_MESSAGES: SceneMessage[] = [
  {
    initial: "A",
    name: "asha_mbezi",
    platform: "Instagram DM",
    platformTone: "bg-feed-pink text-ink",
    text: "I want this! How much to Mbezi?",
    left: 70,
    top: 610,
  },
  {
    initial: "A",
    name: "juma_sinza",
    platform: "TikTok message",
    platformTone: "bg-ink text-white",
    text: "Is size M available? I can pay now",
    left: 160,
    top: 700,
  },
]

/**
 * The dashed routes from the messages and the chat to the rider (SVG paths on the stage). Each starts
 * under the card it leaves, so the card covers its first dash.
 */
export const SCENE_ROUTES = [
  "M325 640 H515 Q560 641 568 695 L600 885",
  "M952 760 H1064",
  "M875 781 Q862 825 845 890",
]

/**
 * On phones the scene cannot sit around the text, so it is shown under it in two parts: the post and
 * the buyers' DMs (steps 1 and 2), then the WhatsApp close and the hand-off to Moova (steps 3 and 4).
 */
export const SCENE_VIEWS = {
  start: { left: 50, top: 95, width: 400, height: 680 },
  end: { left: 780, top: 535, width: 590, height: 470 },
} as const

/** The rider waiting on the road: left edge and width on the stage, standing on the road's top. */
export const SCENE_RIDER = { left: 590, width: 255, bottom: 55.5 } as const
