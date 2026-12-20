import tiktokPost from "@/assets/images/social post/tiktok.png"
import tiktokProfile from "@/assets/images/social post/profilecard1.png"
import shopChat from "@/assets/images/social post/ViewBuyerView.png"

/*
 * The hero is drawn on a 1440 x 1000 stage (the design from the top of the page to the bottom of the
 * road). Every position below is in that stage's pixels.
 */
export const STAGE = { width: 1440, height: 1000 } as const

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
  { src: tiktokPost, alt: "Mwanga Shop's TikTok post of an Ankara wrap dress", left: 43, top: 149, width: 218, rotate: 5 },
  {
    src: tiktokProfile,
    alt: "Mwanga Shop's TikTok profile: delivery with Moova, tracked by SMS",
    left: 98.5,
    top: 554,
    width: 261,
    rotate: -3,
  },
  {
    src: shopChat,
    alt: "WhatsApp chat with Mwanga Shop: the buyer pays and gets a Moova tracking link",
    left: 1121,
    top: 158,
    width: 240,
    rotate: -4.5,
  },
]

/** The buyer's journey around the hero text, as numbered in the design (it numbers the last two 4). */
export const SCENE_STEPS = [
  { number: 1, label: "See it on TikTok", left: 40, top: 100 },
  { number: 2, label: "Visit the shop profile", left: 70, top: 520 },
  { number: 3, label: "Chat and pay", left: 1090, top: 128 },
  { number: 4, label: "Track with Moova", left: 1050, top: 540 },
  { number: 4, label: "Arriving in 4 min", left: 787, top: 760 },
] as const

/** The Moova SMS the buyer gets once the rider is on the way, tilted under step 4. */
export const SCENE_SMS = { left: 1039, top: 591, width: 275, rotate: 2.4 } as const

/** The dashed routes: from the shop profile and from the tracking card to the rider, and on to the SMS. */
export const SCENE_ROUTES = [
  "M340 760 H530 Q563 761 571 790 L620 885",
  "M896 708 Q868 728 867 756 L838 885",
  "M1016 700 H1044",
]

/** The rider waiting on the road: left edge and width on the stage, standing on the road. */
export const SCENE_RIDER = { left: 590, width: 255, bottom: 52 } as const

/** The road along the bottom of the stage, with its lane marks. */
export const ROAD = { height: 64, dashTop: 30, dashHeight: 5 } as const

/**
 * On phones the scene cannot sit around the text, so it is shown under it in two parts: the post and
 * the shop profile (steps 1 and 2), then the chat and the SMS (steps 3 and 4).
 */
export const SCENE_VIEWS = {
  start: { left: 30, top: 90, width: 350, height: 800 },
  end: { left: 1030, top: 118, width: 360, height: 710 },
} as const
