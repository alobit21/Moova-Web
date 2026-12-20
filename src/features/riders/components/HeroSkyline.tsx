import type { CSSProperties } from "react"
import { revealDelay } from "@/components/animation/reveal-timing"
import { useInView } from "@/hooks/useInView"
import { GROUND_Y, ROAD_LINE_HEIGHT, SKYLINE, SKYLINE_PERIOD, STAGE, type Building } from "../data/hero"

/** The skyline is drawn once on the stage and once more on each side of it, for wide screens. */
const REPEATS = [-SKYLINE_PERIOD, 0, SKYLINE_PERIOD]
const STRIP_LEFT = -SKYLINE_PERIOD
const STRIP_WIDTH = STAGE.width + 2 * SKYLINE_PERIOD
const STRIP_TOP = Math.min(...SKYLINE.map((building) => building.top))
const STRIP_HEIGHT = GROUND_Y + ROAD_LINE_HEIGHT - STRIP_TOP
/** Only the top corners show rounded: each building is drawn past the ground line, under the road. */
const CORNER_RADIUS = 8

/**
 * The translucent skyline over the bottom of the hero and the road's yellow line, standing on the
 * bottom of its container. Buildings stand up from left to right when it comes into view (the
 * reference's grow).
 */
export function HeroSkyline() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.12 })

  return (
    // Watched at the stage's width: the strip itself is mostly off screen, more so on phones
    <div ref={ref} className="absolute inset-x-0 bottom-0" style={{ height: STRIP_HEIGHT }} aria-hidden>
      <svg
        viewBox={`${STRIP_LEFT} ${STRIP_TOP} ${STRIP_WIDTH} ${STRIP_HEIGHT}`}
        className="absolute top-0 h-full max-w-none"
        style={{ left: STRIP_LEFT, width: STRIP_WIDTH }}
      >
        {REPEATS.map((offset) =>
          SKYLINE.map((building, index) => (
            <BuildingShape
              key={`${offset}-${building.x}`}
              building={building}
              offset={offset}
              shown={inView}
              delay={revealDelay(index)}
            />
          ))
        )}
        <rect x={STRIP_LEFT} y={GROUND_Y} width={STRIP_WIDTH} height={ROAD_LINE_HEIGHT} fill="var(--color-reward)" />
      </svg>
    </div>
  )
}

function BuildingShape({ building, offset, shown, delay }: { building: Building; offset: number; shown: boolean; delay: number }) {
  return (
    <rect
      data-reveal="grow"
      data-shown={shown || undefined}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      x={building.x + offset}
      y={building.top}
      width={building.width}
      height={GROUND_Y - building.top + CORNER_RADIUS}
      rx={CORNER_RADIUS}
      fill="rgb(255 255 255 / 0.08)"
    />
  )
}
