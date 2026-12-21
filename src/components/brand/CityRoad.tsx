import type { CSSProperties } from "react"
import evBike from "@/assets/images/driver/EV Bike.png"
import { revealDelay } from "@/components/animation/reveal-timing"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"
import { HOME_CITY, SKYLINE, type Building, type BuildingColors } from "./city-skyline"

/* Design coordinates: a 1440 x 200 strip, buildings standing on the road at y = 150. */
const VIEW_W = 1440
const VIEW_H = 200
const GROUND_Y = 150
const WINDOW = { width: 12, height: 14, stepX: 26, stepY: 28, top: 16 }
/** Where the rider stops to drop off, as a share of the road (from the reference site). */
const RIDER_STOP = "56.94%"

interface CityRoadProps {
  /** One colour set per building of the skyline */
  colors?: BuildingColors[]
  /** The tarmac: brand blue on Home, ink on Company */
  road?: string
  className?: string
}

/**
 * The city the rider delivers through. The skyline keeps the design's scale and is cropped at the
 * sides on narrow screens; from 1440px up it grows with the page. Buildings rise from left to right
 * when the road comes into view.
 */
export function CityRoad({ colors = HOME_CITY, road = "var(--color-brand-primary)", className }: CityRoadProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.12 })

  return (
    <div ref={ref} className={cn("relative h-[max(200px,13.89vw)] w-full overflow-hidden", className)} aria-hidden>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <pattern id="road-dash" width="64" height={VIEW_H} patternUnits="userSpaceOnUse">
            <rect x="20" y="173" width="24" height="4" rx="2" fill="var(--color-reward)" />
          </pattern>
        </defs>

        {SKYLINE.map((building, index) => (
          <BuildingShape
            key={building.x}
            building={building}
            colors={colors[index]}
            shown={inView}
            delay={revealDelay(index)}
          />
        ))}

        <rect y={GROUND_Y} width={VIEW_W} height={VIEW_H - GROUND_Y} fill={road} />
        <rect y={GROUND_Y} width={VIEW_W} height={VIEW_H - GROUND_Y} fill="url(#road-dash)" />
      </svg>

      <Rider />
    </div>
  )
}

/** Rides in, stops at the drop-off point, then rides on; speed lines trail it while it moves. With reduced motion it waits at the drop-off point. */
function Rider() {
  return (
    <div
      className="absolute inset-x-0 bottom-[13.5%] h-[41%] animate-rider-drive motion-reduce:translate-x-(--rider-stop)"
      style={{ "--rider-stop": RIDER_STOP } as CSSProperties}
    >
      <div className="relative h-full w-fit origin-bottom animate-rider-bob">
        <span className="absolute top-[38%] right-full -mr-[6%] h-[30%] w-[38%] animate-speed-lines motion-reduce:hidden">
          <span className="absolute top-0 left-0 h-0.5 w-[70%] rounded-full bg-ink" />
          <span className="absolute top-1/2 left-0 h-0.5 w-full rounded-full bg-ink" />
          <span className="absolute bottom-0 left-[4.5%] h-0.5 w-[55%] rounded-full bg-ink" />
        </span>
        <img src={evBike} alt="" className="h-full w-auto" draggable={false} />
      </div>
    </div>
  )
}

interface BuildingShapeProps {
  building: Building
  colors: BuildingColors
  shown: boolean
  delay: number
}

function BuildingShape({ building, colors, shown, delay }: BuildingShapeProps) {
  const { x, width, height, cols, rows } = building
  const top = GROUND_Y - height
  const gridWidth = cols * WINDOW.stepX - (WINDOW.stepX - WINDOW.width)
  const firstX = x + (width - gridWidth) / 2

  return (
    <g
      data-reveal="grow"
      data-shown={shown || undefined}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {/* Drawn past the ground line so only the top corners show rounded */}
      <rect
        x={x}
        y={top}
        width={width}
        height={height + 12}
        rx="8"
        fill={colors.body}
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      {Array.from({ length: rows * cols }, (_, i) => (
        <rect
          key={i}
          x={firstX + (i % cols) * WINDOW.stepX}
          y={top + WINDOW.top + Math.floor(i / cols) * WINDOW.stepY}
          width={WINDOW.width}
          height={WINDOW.height}
          rx="3"
          fill={colors.window}
          stroke="var(--color-ink)"
          strokeWidth="2"
        />
      ))}
    </g>
  )
}
