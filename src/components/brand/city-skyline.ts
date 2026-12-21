export interface Building {
  x: number
  width: number
  height: number
  cols: number
  rows: number
}

/** The skyline along the road, in the design's 1440px-wide coordinates. */
export const SKYLINE: Building[] = [
  { x: 0, width: 96, height: 94, cols: 3, rows: 3 },
  { x: 104, width: 132, height: 138, cols: 4, rows: 4 },
  { x: 245, width: 110, height: 68, cols: 3, rows: 2 },
  { x: 363, width: 146, height: 118, cols: 5, rows: 4 },
  { x: 518, width: 123, height: 82, cols: 4, rows: 2 },
  { x: 650, width: 100, height: 148, cols: 3, rows: 5 },
  { x: 760, width: 136, height: 98, cols: 4, rows: 3 },
  { x: 905, width: 114, height: 72, cols: 3, rows: 2 },
  { x: 1028, width: 151, height: 128, cols: 5, rows: 4 },
  { x: 1188, width: 128, height: 88, cols: 4, rows: 3 },
  { x: 1325, width: 105, height: 114, cols: 3, rows: 4 },
]

export interface BuildingColors {
  body: string
  window: string
}

const tone = (body: string, window = body): BuildingColors => ({ body, window })

const LIGHT = tone("var(--color-surface-merchant-strong)")
const WHITE = tone("#FFFFFF")
const BLUE = tone("var(--color-action)", "#FFFFFF")
const PINK = tone("var(--color-feed-pink)")
const YELLOW = tone("var(--color-reward)")
const LILAC = tone("var(--color-feed-lilac)")
const MINT = tone("var(--color-surface-buyer)")

/** One colour set per building of SKYLINE, in order. Home: blues and white. */
export const HOME_CITY: BuildingColors[] = [LIGHT, LIGHT, BLUE, WHITE, WHITE, LIGHT, LIGHT, BLUE, WHITE, WHITE, LIGHT]

/** Company: the five pastels repeating along the road. */
export const COMPANY_CITY: BuildingColors[] = [LIGHT, PINK, YELLOW, LILAC, MINT, LIGHT, PINK, YELLOW, LILAC, MINT, LIGHT]
