import type { ReactNode } from "react"
import type { ValueShape as Shape } from "../data/content"

/** The eight-point star: outer and inner points alternating around its centre. */
const STAR_POINTS = Array.from({ length: 16 }, (_, i) => {
  const radius = i % 2 === 0 ? 88 : 46
  const angle = (Math.PI / 8) * i - Math.PI / 2
  return `${90 + radius * Math.cos(angle)},${90 + radius * Math.sin(angle)}`
}).join(" ")

/** Each shape at its design size, filled in the brand colour the design gives it. */
const SHAPES: Record<Shape, { width: number; height: number; drawing: ReactNode }> = {
  circle: {
    width: 162,
    height: 162,
    drawing: <circle cx="81" cy="81" r="80" fill="var(--color-brand-primary)" />,
  },
  tile: {
    width: 172,
    height: 172,
    drawing: (
      <rect
        x="31"
        y="31"
        width="110"
        height="110"
        rx="26"
        transform="rotate(-22 86 86)"
        fill="var(--color-trust)"
      />
    ),
  },
  star: {
    width: 180,
    height: 180,
    drawing: <polygon points={STAR_POINTS} fill="var(--color-reward)" />,
  },
  triangle: {
    width: 164,
    height: 128,
    drawing: <polygon points="82,1 163,127 1,127" fill="var(--color-energy)" />,
  },
  arch: {
    width: 222,
    height: 58,
    drawing: <path d="M1 57 A110 56 0 0 1 221 57 L160 57 A49 26 0 0 0 62 57 Z" fill="var(--color-brand-primary)" />,
  },
}

/** The playful shape at the foot of a values card. */
export function ValueShape({ shape }: { shape: Shape }) {
  const { width, height, drawing } = SHAPES[shape]

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      stroke="var(--color-ink)"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden
    >
      {drawing}
    </svg>
  )
}
