import { cn } from "@/lib/utils"
import {
  BUILDINGS,
  NIGHT_BUILDING,
  ROAD_DASH,
  ROAD_TOP,
  SCENE,
  SUN_RADIUS,
  WINDOW,
  type GoalBuilding,
  type GoalMoment,
  type GoalPill,
} from "../data/daily-goal"

/** The street at one moment of the day: sky, sun, buildings, road and the notes over it. */
export function GoalScene({ moment }: { moment: GoalMoment }) {
  const { sky, sun, night, pills } = moment

  return (
    <div className="absolute inset-0">
      <svg viewBox={`0 0 ${SCENE.width} ${SCENE.height}`} className="absolute inset-0 size-full" aria-hidden>
        <rect width={SCENE.width} height={SCENE.height} fill={sky} />
        <circle cx={sun.cx} cy={sun.cy} r={SUN_RADIUS} fill={sun.color} />
        {BUILDINGS.map((building) => (
          <Building key={building.x} building={building} night={night} />
        ))}
        <rect y={ROAD_TOP} width={SCENE.width} height={SCENE.height - ROAD_TOP} fill="var(--color-ink)" />
        {Array.from({ length: ROAD_DASH.count }, (_, i) => (
          <rect
            key={i}
            x={ROAD_DASH.x + i * ROAD_DASH.step}
            y={ROAD_DASH.y}
            width={ROAD_DASH.width}
            height={ROAD_DASH.height}
            rx={ROAD_DASH.height / 2}
            fill="var(--color-reward)"
          />
        ))}
      </svg>

      {pills.map((pill) => (
        <Pill key={pill.y} pill={pill} />
      ))}
    </div>
  )
}

function Building({ building, night }: { building: GoalBuilding; night: boolean }) {
  const { x, top, width, cols, rows, day } = building

  return (
    <g>
      {/* The outline is drawn inside the box, and the body runs under the road */}
      <rect
        x={x + 1}
        y={top + 1}
        width={width - 2}
        height={ROAD_TOP - top + 8}
        rx="9"
        fill={night ? NIGHT_BUILDING : day}
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      {Array.from({ length: rows * cols }, (_, i) => (
        <rect
          key={i}
          x={x + WINDOW.insetX + (i % cols) * WINDOW.stepX}
          y={top + WINDOW.insetY + Math.floor(i / cols) * WINDOW.stepY}
          width={WINDOW.width}
          height={WINDOW.height}
          rx={WINDOW.radius}
          fill={night ? "var(--color-reward)" : "#FFFFFF"}
        />
      ))}
    </g>
  )
}

function Pill({ pill }: { pill: GoalPill }) {
  const { label, x, y, tone, dot } = pill

  return (
    <p
      className={cn(
        "absolute flex h-8 items-center gap-2 rounded-full border-2 border-ink px-4 text-label-sm font-semibold whitespace-nowrap",
        tone
      )}
      style={{ left: x, top: y }}
    >
      {dot && <span className={cn("size-2 rounded-full", dot)} aria-hidden />}
      {label}
    </p>
  )
}
