import { useEffect, useRef, useState } from "react"
import evBike from "@/assets/images/driver/EV Bike.png"
import { cn } from "@/lib/utils"
import { GOAL_RIDER } from "../data/daily-goal"

/** How long the drive to the next stop takes, and the fade when the day starts over (the reference's). */
const DRIVE_MS = 1800
const FADE_MS = 350

type Phase = "parked" | "driving" | "fading" | "placing"

/**
 * Juma on the road. Moving on to a later stop he drives there, bobbing faster with speed lines behind
 * him; when the day starts over he fades out and reappears at the first stop.
 */
export function GoalRider({ x }: { x: number }) {
  const [shownX, setShownX] = useState(x)
  const [phase, setPhase] = useState<Phase>("parked")
  const previousX = useRef(x)

  useEffect(() => {
    const from = previousX.current
    previousX.current = x
    if (x === from) return
    let timer = 0
    let frame = 0

    if (x > from) {
      setShownX(x)
      setPhase("driving")
      timer = window.setTimeout(() => setPhase("parked"), DRIVE_MS)
    } else {
      setPhase("fading")
      timer = window.setTimeout(() => {
        // Jumps back with its transition off; two frames, so the jump is painted before it shows again
        setShownX(x)
        setPhase("placing")
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => setPhase("parked"))
        })
      }, FADE_MS)
    }
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [x])

  const driving = phase === "driving"

  return (
    <div
      className={cn(
        "pointer-events-none absolute transition-[left,opacity] duration-[1800ms,350ms] ease-[cubic-bezier(0.45,0.05,0.35,1),ease]",
        phase === "placing" && "transition-none",
        (phase === "fading" || phase === "placing") && "opacity-0"
      )}
      style={{ left: shownX, top: GOAL_RIDER.top, width: GOAL_RIDER.width, height: GOAL_RIDER.height }}
    >
      <div className={cn("relative size-full origin-bottom animate-rider-bob", driving && "[animation-duration:0.22s]")}>
        <span
          className={cn(
            "absolute top-[38%] right-full -mr-[6%] h-[30%] w-[38%] opacity-0 transition-opacity duration-300 motion-reduce:hidden",
            driving && "opacity-55"
          )}
          aria-hidden
        >
          <span className="absolute inset-0 animate-rider-streak">
            <span className="absolute top-0 left-0 h-0.5 w-[70%] rounded-full bg-ink" />
            <span className="absolute top-1/2 left-0 h-0.5 w-full rounded-full bg-ink" />
            <span className="absolute bottom-0 left-[4.5%] h-0.5 w-[55%] rounded-full bg-ink" />
          </span>
        </span>
        <img src={evBike} alt="Juma on his Moova EV bike" className="size-full" draggable={false} />
      </div>
    </div>
  )
}
