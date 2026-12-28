import { useEffect, useRef, useState } from "react"
import type { VideoClip } from "@/components/brand/VideoLightbox"
import { cn } from "@/lib/utils"
import { YEAR_CHAPTERS, type YearChapter } from "../data/content"
import { CollageItem } from "./CollageItem"
import { Milestones } from "./Milestones"
import { YearNav } from "./YearNav"

const tabId = (index: number) => `year-tab-${index}`
const panelId = (index: number) => `year-panel-${index}`

/** The journey on phones and tablets: the years one under another, with their buttons pinned above them. */
export function JourneyStack({ onPlay }: { onPlay: (video: VideoClip) => void }) {
  const [index, setIndex] = useState(0)
  const stackRef = useRef<HTMLDivElement>(null)

  // The active year follows the scroll: it is the one crossing the middle of the screen
  useEffect(() => {
    const years = Array.from(stackRef.current?.children ?? [])
    const observer = new IntersectionObserver(
      (entries) => {
        const middle = entries.find((entry) => entry.isIntersecting)
        if (middle) setIndex(years.indexOf(middle.target))
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    years.forEach((year) => observer.observe(year))
    return () => observer.disconnect()
  }, [])

  const scrollToYear = (next: number) => document.getElementById(panelId(next))?.scrollIntoView({ behavior: "smooth" })

  return (
    <section aria-label="Moova's journey, 2023 to today">
      {/* The space above the buttons is for the pinned header */}
      <div className={cn("sticky top-0 z-30 px-5 pt-[72px] pb-3 transition-colors duration-600", YEAR_CHAPTERS[index].tone)}>
        <YearNav index={index} onSelect={scrollToYear} tabId={tabId} panelId={panelId} />
      </div>
      <div ref={stackRef}>
        {YEAR_CHAPTERS.map((chapter, i) => (
          <StackedYear key={chapter.year} chapter={chapter} id={panelId(i)} labelledBy={tabId(i)} onPlay={onPlay} />
        ))}
      </div>
    </section>
  )
}

interface StackedYearProps {
  chapter: YearChapter
  id: string
  labelledBy: string
  onPlay: (video: VideoClip) => void
}

function StackedYear({ chapter, id, labelledBy, onPlay }: StackedYearProps) {
  const { label, title, headline, story, milestones, tone, dark, stat, collage } = chapter
  const softText = dark ? "text-surface-merchant-strong" : "text-ink-soft"

  return (
    <div
      id={id}
      role="tabpanel"
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-14 md:scroll-mt-[65px] overflow-hidden pt-8 pb-14", tone, dark ? "text-white" : "text-ink")}
    >
      <div className="flex max-w-[720px] flex-col gap-4 px-5 md:px-10">
        <p className={cn("text-eyebrow font-bold uppercase", dark ? "text-surface-merchant-strong" : "text-brand-primary")}>{label}</p>
        <p className="text-body-lg font-semibold">{title}</p>
        <h3 className="text-mobile-h2 font-bold tracking-[-0.03em]">{headline}</h3>
        <p className={cn("text-body", softText)}>{story}</p>
        <Milestones items={milestones} />
        {stat && (
          <p className="mt-2 flex items-end gap-3 font-bold">
            <span className="text-[72px] leading-[0.9] tracking-[-0.06em]">{stat.value}</span>
            <span className={cn("max-w-[160px] pb-1 text-body font-semibold", softText)}>{stat.caption}</span>
          </p>
        )}
      </div>

      {/* The collage as a row to swipe through; its notes only make sense laid over the pictures */}
      <ul className="mt-6 flex snap-x scroll-px-5 items-center gap-5 overflow-x-auto px-5 py-5 md:scroll-px-10 md:px-10 [scrollbar-width:none]">
        {collage
          .filter((piece) => piece.kind !== "note")
          .map((piece, index) => (
            <li key={index} className="shrink-0 snap-start">
              <CollageItem piece={piece} onPlay={onPlay} />
            </li>
          ))}
      </ul>
    </div>
  )
}
