import type { CSSProperties } from "react"

/* The shields' own metals, one per level, from the design (they are not theme tokens). */
const METALS = {
  copper: { rim: "#F2B48C", face: "#C46A3C" },
  bronze: { rim: "#E0AF7D", face: "#8C5A2C" },
  silver: { rim: "#E2E7EF", face: "#8B94A3" },
  gold: { rim: "#FFE08A", face: "#D99A00" },
  platinum: { rim: "#C9D4FF", face: "#3D4875" },
} as const

export type RankMetal = keyof typeof METALS

interface RankShieldProps {
  /** The level's metal. The hero wears gold; the closing card shows copper, the first level. */
  metal?: RankMetal
  className?: string
  style?: CSSProperties
}

/** A rank shield with its star (78 x 97 at full size). */
export function RankShield({ metal = "gold", className, style }: RankShieldProps) {
  const { rim, face } = METALS[metal]

  return (
    <svg viewBox="0 0 78 97" className={className} style={style} aria-hidden>
      <path
        d="M39 3 L75.5 16.5 V46 C75.5 68 58 84 39 94 C20 84 2.5 68 2.5 46 V16.5 Z"
        fill={rim}
        stroke="var(--color-ink)"
        strokeWidth="5"
        strokeLinejoin="round"
        // The ink outline sits outside the gold, as in the design
        paintOrder="stroke"
      />
      <path d="M39 15.5 L64.5 27 V48 C64.5 63 53 75 39 82 C25 75 13.5 63 13.5 48 V27 Z" fill={face} />
      <path
        d="M39 33 L42.8 43.7 L54.2 44.1 L45.2 51 L48.4 61.9 L39 55.5 L29.6 61.9 L32.8 51 L23.8 44.1 L35.2 43.7 Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}
