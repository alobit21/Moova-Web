import { Check, Loader, Package, Trophy, type LucideIcon } from "lucide-react"

/*
 * The hero is drawn on a 1440 x 998 stage (the design from the top of the page to the bottom of the
 * road's yellow line). Every position below is in that stage's pixels.
 */
export const STAGE = { width: 1440, height: 998 } as const

/** The blue disc behind the rider's helmet. */
export const SCENE_DISC = { left: 812, top: 189, size: 496 } as const

/** The rider portrait, standing on the skyline's ground. */
export const SCENE_RIDER = { left: 759, top: 276, width: 623 } as const

/** The rank shield beside the helmet. */
export const SCENE_SHIELD = { left: 871, top: 577, width: 78 } as const

/** The points pill over the disc. */
export const SCENE_POINTS = { left: 1119.5, top: 206.5 } as const
/** The part of the stage the scene covers: on phones it is shown on its own, under the text. */
export const SCENE_VIEW = { left: 750, top: 180, width: 640, height: STAGE.height - 180 } as const

/** Where the buildings stand: the top of the road's yellow line. */
export const GROUND_Y = 988
/** The road's yellow line under the skyline. */
export const ROAD_LINE_HEIGHT = 10

export interface Building {
  x: number
  width: number
  /** Top edge on the stage; every building stands on GROUND_Y. */
  top: number
}

/**
 * The skyline along the bottom of the hero, drawn over the rider in translucent white. The design
 * spaces the buildings 20px apart and repeats the pattern every 1460px, so it carries on seamlessly
 * past the stage on wide screens.
 */
export const SKYLINE: Building[] = [
  { x: 0, width: 70, top: 948 },
  { x: 90, width: 99, top: 895 },
  { x: 209, width: 78, top: 922 },
  { x: 307, width: 107, top: 869 },
  { x: 434, width: 86, top: 896 },
  { x: 540, width: 115, top: 923 },
  { x: 675, width: 94, top: 870 },
  { x: 789, width: 73, top: 897 },
  { x: 882, width: 102, top: 924 },
  { x: 1004, width: 81, top: 871 },
  { x: 1105, width: 110, top: 898 },
  { x: 1235, width: 89, top: 925 },
  { x: 1344, width: 96, top: 872 },
]
export const SKYLINE_PERIOD = 1460

export interface TickerItem {
  icon: LucideIcon
  text: string
}

/** The live activity under the hero. The row is cut at the page edge, as in the design. */
export const TICKER_ITEMS: TickerItem[] = [
  { icon: Package, text: "Kicks TZ in Mbezi just sent a delivery · 2 min ago" },
  { icon: Check, text: "Asha in Sinza received her order · 4 min ago" },
  { icon: Trophy, text: "Rider Juma reached Bronze level · 9 min ago" },
  { icon: Loader, text: "A new shop joined from Kariakoo" },
]
