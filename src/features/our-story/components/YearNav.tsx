import type { CSSProperties, KeyboardEvent, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { YEAR_CHAPTERS } from "../data/content"

interface YearNavProps {
  index: number
  onSelect: (index: number) => void
  /** The ids of a year's button and of the part it opens */
  tabId: (index: number) => string
  panelId: (index: number) => string
  /** The bar that fills on the active year's button while the journey plays */
  timer?: ReactNode
  className?: string
}

/** "Our journey": a button for each year, with the blue pill on the one shown and a bar for how far along it is. */
export function YearNav({ index, onSelect, tabId, panelId, timer, className }: YearNavProps) {
  const { dark } = YEAR_CHAPTERS[index]
  const last = YEAR_CHAPTERS.length - 1

  const onKeyDown = (event: KeyboardEvent) => {
    const targets: Record<string, number> = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    const next = Math.min(last, Math.max(0, target))
    onSelect(next)
    document.getElementById(tabId(next))?.focus()
  }

  return (
    <div className={cn("flex flex-col items-center gap-2.5", className)}>
      <div className="flex items-center gap-3.5">
        <span
          className={cn(
            "hidden text-eyebrow font-bold uppercase transition-colors duration-600 md:block",
            dark ? "text-surface-merchant-strong" : "text-brand-primary"
          )}
          aria-hidden
        >
          Our journey
        </span>
        <div
          role="tablist"
          aria-label="Moova's journey by year"
          onKeyDown={onKeyDown}
          className="relative flex gap-(--gap) [--gap:8px] [--tab:74px] md:[--gap:10px] md:[--tab:103px]"
        >
          {YEAR_CHAPTERS.map((chapter, i) => (
            <div key={chapter.year} className="group relative">
              <button
                id={tabId(i)}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-controls={panelId(i)}
                tabIndex={i === index ? 0 : -1}
                onClick={() => onSelect(i)}
                className="h-10 w-(--tab) cursor-pointer rounded-full border-2 border-ink bg-white text-label font-bold text-ink shadow-ink transition-colors hover:text-action focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-reward md:h-[49px]"
              >
                {chapter.year}
              </button>
              {i !== index && <YearPreview chapter={chapter} />}
            </div>
          ))}

          {/* The pill slides over the buttons, carrying the active year */}
          <span
            style={{ "--index": index } as CSSProperties}
            className="pointer-events-none absolute top-0 left-0 flex h-10 w-(--tab) translate-x-[calc(var(--index)*(var(--tab)+var(--gap)))] items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-ink bg-action text-label font-bold text-white transition-[translate] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-[49px]"
            aria-hidden
          >
            <span className="size-2 rounded-full bg-white" />
            {YEAR_CHAPTERS[index].year}
            {timer}
          </span>
        </div>
      </div>

      <div className={cn("h-1.5 w-full max-w-[420px] overflow-hidden rounded-full transition-colors duration-600", dark ? "bg-ink" : "bg-line")} aria-hidden>
        <div
          style={{ width: `${((index + 1) / YEAR_CHAPTERS.length) * 100}%` }}
          className={cn("h-full rounded-full transition-[width,background-color] duration-400", dark ? "bg-white" : "bg-action")}
        />
      </div>
    </div>
  )
}

/** A look at another year, while a mouse rests on its button. */
function YearPreview({ chapter }: { chapter: (typeof YEAR_CHAPTERS)[number] }) {
  return (
    <div
      className="pointer-events-none absolute top-full left-1/2 z-10 mt-3 hidden w-[220px] -translate-x-1/2 -translate-y-1.5 rounded-2xl border-2 border-ink bg-white p-2 opacity-0 shadow-ink transition-[opacity,translate] duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-[120ms] md:block"
      aria-hidden
    >
      <img
        src={chapter.preview.src}
        alt=""
        className="aspect-[3/2] w-full rounded-[10px] object-cover"
        style={{ objectPosition: chapter.preview.focus }}
      />
      <p className="mt-2 text-body-sm leading-tight font-semibold text-ink">{chapter.title.replace(" — ", " · ")}</p>
    </div>
  )
}
