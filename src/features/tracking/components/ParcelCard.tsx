import { ArrowRight, Bike, Check, Package } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ParcelView, StatusTone, TimelineState } from "../lib/parcel-view"

const STATUS_TONE: Record<StatusTone, string> = {
  active: "bg-energy text-white",
  done: "bg-surface-buyer text-trust-strong",
  stopped: "bg-surface-muted text-ink-soft",
}

const MARKER: Record<TimelineState, string> = {
  done: "bg-trust text-white",
  current: "bg-action text-white",
  next: "border border-line bg-surface-muted",
}

interface ParcelCardProps {
  parcel: ParcelView
  /** The design's example (step 3): Call rider is drawn but leads nowhere */
  example?: boolean
  className?: string
}

const CALL_BUTTON =
  "inline-flex h-9 shrink-0 items-center rounded-full border-2 border-ink bg-white px-4 text-[15px] font-semibold text-ink shadow-ink-sm"

/** A parcel on its way: the number and status, the route, each moment so far, and the rider. */
export function ParcelCard({ parcel, example = false, className }: ParcelCardProps) {
  return (
    <article
      className={cn(
        "rounded-[24px] border-2 border-ink bg-white px-7 pt-[22px] pb-7 shadow-ink",
        className
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-x-4">
        <div>
          <p className="text-[12px] leading-4 font-medium text-ink-muted">Tracking number</p>
          <p className="mt-1 text-[22px] leading-7 font-semibold whitespace-nowrap text-ink">{parcel.number}</p>
        </div>
        <p
          className={cn(
            "mt-2 inline-flex sm:mt-3.5 h-[22px] shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-2.5 text-[12px] font-semibold whitespace-nowrap",
            STATUS_TONE[parcel.status.tone]
          )}
        >
          <span className="size-1.5 rounded-full bg-current" aria-hidden />
          {parcel.status.label}
        </p>
      </header>

      <p className="mt-4 flex flex-wrap items-center gap-x-1.5 text-body-sm leading-5 font-semibold text-ink">
        <Package className="size-4 shrink-0 text-brand-primary" strokeWidth={2.25} aria-hidden />
        {parcel.from} <ArrowRight className="size-4 shrink-0" aria-label="to" /> {parcel.to}
      </p>

      <ol className="mt-3">
        {parcel.timeline.map(({ title, detail, state }, index) => {
          const last = index === parcel.timeline.length - 1
          return (
            <li key={title} className="relative flex gap-3.5 pb-2 last:pb-0">
              {!last && (
                <span
                  className={cn(
                    "absolute top-6 bottom-0 left-[9.5px] w-[3px]",
                    state === "done" ? "bg-trust" : "bg-line"
                  )}
                  aria-hidden
                />
              )}
              <span className={cn("relative mt-0.5 grid size-[22px] shrink-0 place-items-center rounded-full", MARKER[state])}>
                {state === "done" && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
                {state === "current" && <Bike className="size-3.5" strokeWidth={2.5} aria-hidden />}
              </span>
              <div>
                <p className={cn("text-body-sm leading-5 font-semibold", state === "next" ? "text-ink-muted" : "text-ink")}>
                  {title}
                  <span className="sr-only">{state === "done" ? " (done)" : state === "current" ? " (now)" : ""}</span>
                </p>
                {detail && (
                  <p className={cn("mt-0.5 text-[12px] leading-4", state === "current" ? "text-action" : "text-ink-muted")}>
                    {detail}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      {/* The rider shows once one is assigned */}
      {parcel.rider && (
        <div className="mt-5 flex items-center gap-3 rounded-[12px] bg-surface-merchant py-[13px] pr-[13px] pl-3.5">
          <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-reward text-ink" aria-hidden>
            <Bike className="size-4" strokeWidth={2.5} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-5 font-semibold text-ink">{parcel.rider.name}</p>
            <p className="text-[12px] leading-4 text-ink-muted">{parcel.rider.detail}</p>
          </div>
          {example ? (
            <span className={CALL_BUTTON}>Call rider</span>
          ) : (
            parcel.rider.phone && (
              <a href={`tel:${parcel.rider.phone}`} className={cn(CALL_BUTTON, "motion-press")}>
                Call rider
              </a>
            )
          )}
        </div>
      )}
    </article>
  )
}
