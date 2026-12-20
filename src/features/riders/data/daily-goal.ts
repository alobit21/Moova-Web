/*
 * "Every trip is a step forward.": Juma's day in three moments. The scene is drawn on a 720 x 552
 * canvas (the design's size) and scaled with the card; every position here is in that canvas.
 */

export const SCENE = { width: 720, height: 552, radius: 24 } as const

/** The road starts here and runs to the bottom of the scene. */
export const ROAD_TOP = 418
/** The yellow centre line: dashes `width` long every `step`, from `x` across the road. */
export const ROAD_DASH = { x: 10, y: 488, width: 28, height: 5, step: 56, count: 13 } as const

/** Windows: a grid from `inset` in from the building's top-left corner. */
export const WINDOW = { width: 10, height: 12, stepX: 24, stepY: 30, insetX: 14, insetY: 18, radius: 2 } as const

/** A building of the street, its window grid, and its colour by day. */
export interface GoalBuilding {
  x: number
  top: number
  width: number
  cols: number
  rows: number
  /** Body colour by day; at night every building turns to NIGHT_BUILDING. */
  day: string
}

export const BUILDINGS: GoalBuilding[] = [
  { x: 0, top: 270, width: 80, cols: 2, rows: 4, day: "var(--color-surface-merchant-strong)" },
  { x: 90, top: 210, width: 109, cols: 4, rows: 6, day: "var(--color-feed-pink)" },
  { x: 209, top: 300, width: 108, cols: 4, rows: 3, day: "var(--color-feed-lilac)" },
  { x: 327, top: 230, width: 107, cols: 4, rows: 6, day: "var(--color-surface-buyer)" },
  { x: 444, top: 260, width: 106, cols: 3, rows: 5, day: "var(--color-surface-merchant-strong)" },
  { x: 560, top: 190, width: 105, cols: 3, rows: 7, day: "var(--color-feed-pink)" },
  // Runs off the right edge of the scene
  { x: 675, top: 280, width: 105, cols: 2, rows: 4, day: "var(--color-feed-lilac)" },
]

/** The buildings at dusk, lit windows on a dark body (the design's own navy, not a theme token). */
export const NIGHT_BUILDING = "#1F346B"

/** A note floating over the street. */
export interface GoalPill {
  label: string
  x: number
  y: number
  /** Tailwind classes for the pill's fill and text */
  tone: string
  /** Colour class of the leading dot; no dot without it */
  dot?: string
}

/** The pills share a 32px row every 52px. */
const PILL_ROW = (row: number) => 90 + row * 52

/** One moment of the day: the scene and what the card says about it. */
export interface GoalMoment {
  time: string
  label: string
  /** How long the card stays on this moment before the next one, as in the reference */
  durationMs: number
  /** Where the rider has got to on the road (left edge of the bike) */
  riderX: number
  night: boolean
  sky: string
  sun: { cx: number; cy: number; color: string }
  pills: GoalPill[]
  eyebrow: string
  title: string
  description: string
  kept: string
  trips: string
  /** Share of the goal kept so far, 0-100 */
  progress: number
}

export const GOAL = "TZS 40,000"

export const GOAL_MOMENTS: GoalMoment[] = [
  {
    time: "06:30",
    label: "Morning",
    durationMs: 3500,
    riderX: 20,
    night: false,
    sky: "var(--color-surface-rider)",
    sun: { cx: 150, cy: 182, color: "var(--color-reward)" },
    pills: [{ label: `Today's goal: ${GOAL}`, x: 60, y: PILL_ROW(0), tone: "bg-ink text-white", dot: "bg-white" }],
    eyebrow: "06:30 · Before the first trip",
    title: `Today I need ${GOAL}.`,
    description: "Rent is due on Friday. School fees next week. Juma sets today's goal in Moova Driver and goes online.",
    kept: "TZS 0",
    trips: "0 trips · 0%",
    progress: 0,
  },
  {
    time: "13:00",
    label: "Midday",
    durationMs: 3500,
    riderX: 230,
    night: false,
    sky: "var(--color-surface-merchant)",
    sun: { cx: 380, cy: 100, color: "var(--color-reward)" },
    pills: [
      { label: "+ TZS 3,200", x: 270, y: PILL_ROW(0), tone: "bg-reward text-ink", dot: "bg-trust" },
      { label: "+ TZS 3,200", x: 310, y: PILL_ROW(1), tone: "bg-reward text-ink", dot: "bg-trust" },
      { label: "+10 points", x: 350, y: PILL_ROW(2), tone: "bg-energy text-white", dot: "bg-white" },
    ],
    eyebrow: "13:00 · Orders keep coming",
    title: "Halfway there by lunch.",
    description: "No waiting at the stage. Six orders found him. After the 20% kijumbe he has kept TZS 19,200 so far.",
    kept: "TZS 19,200",
    trips: "6 trips · 48%",
    progress: 48,
  },
  {
    time: "18:10",
    label: "Evening",
    durationMs: 6000,
    riderX: 430,
    night: true,
    sky: "var(--color-ink)",
    sun: { cx: 622, cy: 210, color: "var(--color-energy)" },
    pills: [
      { label: "Goal reached!", x: 60, y: PILL_ROW(0), tone: "bg-surface-buyer text-trust-strong", dot: "bg-trust" },
      { label: "Rent ✓", x: 60, y: PILL_ROW(1), tone: "bg-white text-ink" },
      { label: "School fees: on track", x: 60, y: PILL_ROW(2), tone: "bg-white text-ink" },
    ],
    eyebrow: "18:10 · Goal reached",
    title: "Goal reached. Home before dark.",
    description: "13 trips, TZS 41,600 kept and 130 points toward Bronze. Rent is covered. Tomorrow's goal is already set.",
    kept: "TZS 41,600",
    trips: "13 trips · 100%",
    progress: 100,
  },
]

/** The sun's radius, the same at every hour. */
export const SUN_RADIUS = 59
/** The rider on the road: the bike image's box, its top edge fixed. */
export const GOAL_RIDER = { top: 330, width: 269, height: 168 } as const
