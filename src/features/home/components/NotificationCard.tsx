import { cn } from "@/lib/utils"
import type { HeroNotification } from "../data/hero"

type NotificationCardProps = Omit<HeroNotification, "position"> & { className?: string }

/** An SMS update as the buyer sees it. */
export function NotificationCard({ icon: Icon, tone, title, time, body, className }: NotificationCardProps) {
  return (
    <div className={cn("flex w-[360px] gap-3.5 rounded-2xl bg-white p-4 shadow-float", className)}>
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg", tone)}>
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-label font-bold text-ink">{title}</span>
          <span className="text-body-sm text-ink-muted">{time}</span>
        </p>
        <p className="mt-1 text-body-sm text-ink-soft">{body}</p>
      </div>
    </div>
  )
}
