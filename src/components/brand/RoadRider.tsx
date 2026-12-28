import type { CSSProperties } from "react"
import evBike from "@/assets/images/driver/EV Bike.png"
import { cn } from "@/lib/utils"

interface RoadRiderProps {
  /** Where the rider stops to drop off, as a share of the road */
  stop: string
  /** Height, and distance from the bottom of the road's box */
  className?: string
}

/** Rides in, stops at the drop-off point, then rides on; speed lines trail it while it moves. With reduced motion it waits at the drop-off point. */
export function RoadRider({ stop, className }: RoadRiderProps) {
  return (
    <div
      className={cn("absolute inset-x-0 animate-rider-drive motion-reduce:translate-x-(--rider-stop)", className)}
      style={{ "--rider-stop": stop } as CSSProperties}
      aria-hidden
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
