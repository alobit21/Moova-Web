import type { CSSProperties } from "react"
import evBike from "@/assets/images/driver/EV Bike.png"

/**
 * The rider waiting to deliver (the reference's parked bike): the engine shakes it and speed lines
 * stream out behind it. With reduced motion it stands still.
 * The speed lines sit against the bike itself, which fills 9.4%-91.3% x 5.5%-96.5% of the image.
 */
export function ParkedRider({ style, className }: { style?: CSSProperties; className?: string }) {
  return (
    <div style={style} className={className}>
      <div className="relative animate-ride-engine motion-reduce:animate-none">
        <span className="absolute top-[41.9%] right-[87.3%] h-[23.7%] w-[18%] animate-ride-streak motion-reduce:hidden" aria-hidden>
          <span className="absolute top-0 left-0 h-[3px] w-[80%] rounded-full bg-ink" />
          <span className="absolute top-1/2 left-0 h-[3px] w-full -translate-y-1/2 rounded-full bg-ink" />
          <span className="absolute bottom-0 left-[6%] h-[3px] w-[60%] rounded-full bg-ink" />
        </span>
        <img src={evBike} alt="A Moova rider ready to deliver" className="w-full" draggable={false} />
      </div>
    </div>
  )
}
