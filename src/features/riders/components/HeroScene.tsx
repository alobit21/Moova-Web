import riderPortrait from "@/assets/images/driver/Rider Hero.png"
import { cn } from "@/lib/utils"
import { SCENE_DISC, SCENE_ORIGIN, SCENE_POINTS, SCENE_RIDER, SCENE_SCALE, SCENE_SHIELD } from "../data/hero"
import { RankShield } from "./RankShield"

/**
 * The rider on the hero's right: the blue disc, the rider, the rank shield and the points pill. Drawn
 * on the hero's stage; it floats as one piece once it has entered.
 */
export function HeroScene({ floatDelay, className }: { floatDelay: number; className?: string }) {
  return (
    <div
      className={cn("absolute inset-0 animate-float motion-reduce:animate-none", className)}
      style={{
        animationDelay: `${floatDelay}ms`,
        scale: SCENE_SCALE,
        transformOrigin: `${SCENE_ORIGIN.x}px ${SCENE_ORIGIN.y}px`,
      }}
    >
      <span
        className="absolute rounded-full bg-brand-primary"
        style={{ left: SCENE_DISC.left, top: SCENE_DISC.top, width: SCENE_DISC.size, height: SCENE_DISC.size }}
        aria-hidden
      />
      <img
        src={riderPortrait}
        alt="A Moova rider in the yellow Moova helmet"
        className="absolute"
        style={{ left: SCENE_RIDER.left, top: SCENE_RIDER.top, width: SCENE_RIDER.width }}
        draggable={false}
      />
      <RankShield className="absolute" style={{ left: SCENE_SHIELD.left, top: SCENE_SHIELD.top, width: SCENE_SHIELD.width }} />
      <p
        className="absolute inline-flex items-center gap-2 rounded-full border-2 border-ink bg-energy px-4 py-1.5 text-label-sm font-semibold whitespace-nowrap text-white"
        style={{ left: SCENE_POINTS.left, top: SCENE_POINTS.top }}
      >
        <span className="size-2 rounded-full bg-white" aria-hidden />
        +10 points · verified delivery
      </p>
    </div>
  )
}
