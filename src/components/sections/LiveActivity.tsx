import { Check, Package, Trophy, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import { cn } from "@/lib/utils"

interface ActivityItem {
  icon: LucideIcon
  text: string
}

/** What just happened on Moova, as the design shows it on the Riders and Customers pages. */
const LIVE_ACTIVITY: ActivityItem[] = [
  { icon: Package, text: "Kicks TZ in Mbezi just sent a delivery · 2 min ago" },
  { icon: Check, text: "Asha in Sinza received her order · 4 min ago" },
  { icon: Trophy, text: "Rider Juma reached Bronze level · 9 min ago" },
  { icon: LoaderIcon, text: "A new shop joined from Kariakoo" },
]

/**
 * The live activity row: the LIVE pill, then what just happened on Moova rolling by in a loop, so
 * every item is read in full on any screen. Hovering holds it; with reduced motion it stays still.
 * The page gives the box its height and shape.
 */
export function LiveActivity({ className }: { className?: string }) {
  return (
    <Reveal className={cn("flex items-center overflow-hidden pl-4 whitespace-nowrap", className)}>
      <p className="relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-ink bg-energy px-4 py-1.5 text-body-sm leading-[17px] font-semibold text-white">
        <span className="size-2 rounded-full bg-white" aria-hidden />
        LIVE
      </p>
      <div className="group min-w-0 flex-1 overflow-hidden">
        {/* The items twice over, so the loop has no gap; the copy is hidden from screen readers */}
        <div className="flex w-max animate-ticker group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          <ActivityList />
          <ActivityList hidden />
        </div>
      </div>
    </Reveal>
  )
}

function ActivityList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-6 pl-6" aria-hidden={hidden || undefined}>
      {LIVE_ACTIVITY.map(({ icon: Icon, text }) => (
        <li key={text} className="flex shrink-0 items-center gap-2 text-label-sm font-semibold text-white">
          <Icon className="size-[18px] shrink-0 text-reward" aria-hidden />
          {text}
        </li>
      ))}
    </ul>
  )
}
