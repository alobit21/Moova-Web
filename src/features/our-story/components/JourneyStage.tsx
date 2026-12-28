import { useState, useSyncExternalStore, type FocusEvent } from "react"
import type { VideoClip } from "@/components/brand/VideoLightbox"
import { useAutoAdvance } from "@/hooks/useAutoAdvance"
import { useFitScale } from "@/hooks/useFitScale"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"
import { YEAR_CHAPTERS } from "../data/content"
import { JourneyControls } from "./JourneyControls"
import { YearNav } from "./YearNav"
import { YearScene, type SceneState } from "./YearScene"

/** The stage is drawn at the design's size, then scaled to the screen as a whole. */
const STAGE = { width: 1440, height: 960 }
/** Room for the pinned header above the stage */
const HEADER_SPACE = 72
/** On low screens the stage shrinks to show in full, but no further than this: its text must stay readable. */
const MIN_HEIGHT_FIT = 0.72
/** Each year stays this long while the journey plays by itself. */
const YEAR_DURATIONS_MS = YEAR_CHAPTERS.map(() => 6000)
const LAST = YEAR_CHAPTERS.length - 1

const tabId = (index: number) => `year-tab-${index}`
const panelId = (index: number) => `year-panel-${index}`

interface JourneyStageProps {
  /** Holds the journey, e.g. while a video plays over the page */
  paused: boolean
  onPlay: (video: VideoClip) => void
}

/** The journey on desktops: one stage where the years follow each other. */
export function JourneyStage({ paused, onPlay }: JourneyStageProps) {
  const [fitRef, widthFit] = useFitScale<HTMLDivElement>(STAGE.width)
  const heightFit = Math.max(MIN_HEIGHT_FIT, (useWindowHeight() - HEADER_SPACE) / STAGE.height)
  const [viewRef, inView] = useInView<HTMLElement>({ threshold: 0.4, triggerOnce: false })
  const [playing, setPlaying] = useState(true)
  const [keyboardInside, setKeyboardInside] = useState(false)
  const { index, setIndex, fillRef, hold } = useAutoAdvance(YEAR_DURATIONS_MS, {
    paused: paused || !playing || !inView || keyboardInside,
  })

  // The year being left stays on the stage while the next one comes in
  const [change, setChange] = useState<{ index: number; previous: number | null }>({ index, previous: null })
  if (change.index !== index) setChange({ index, previous: change.index })
  const { previous } = change
  const wrapsAround = previous === LAST && index === 0
  const direction = previous === null || index > previous || wrapsAround ? 1 : -1

  const sceneState = (i: number): SceneState => {
    if (i === index) return previous === null ? "open" : "entering"
    return i === previous ? "leaving" : undefined
  }

  const onFocus = (event: FocusEvent) => setKeyboardInside(event.target.matches(":focus-visible"))
  const onBlur = () => setKeyboardInside(false)

  return (
    <section
      ref={viewRef}
      aria-label="Moova's journey, 2023 to today"
      onFocus={onFocus}
      onBlur={onBlur}
      style={{ paddingTop: HEADER_SPACE }}
      className={cn("overflow-hidden transition-colors delay-100 duration-600", YEAR_CHAPTERS[index].tone)}
    >
      <div ref={fitRef} className="mx-auto max-w-page">
        <div className="relative mx-auto" style={{ ...STAGE, zoom: Math.min(widthFit, heightFit) }}>
          {YEAR_CHAPTERS.map((chapter, i) => (
            <YearScene
              key={chapter.year}
              chapter={chapter}
              state={sceneState(i)}
              direction={direction}
              id={panelId(i)}
              labelledBy={tabId(i)}
              onPlay={onPlay}
            />
          ))}
          <div {...hold} className="absolute top-9 left-1/2 -translate-x-1/2">
            <YearNav
              index={index}
              onSelect={setIndex}
              tabId={tabId}
              panelId={panelId}
              timer={
                <span className={cn("absolute inset-x-3.5 bottom-1.5 h-[3px]", !playing && "opacity-0")}>
                  <span ref={fillRef} className="block h-full w-0 rounded-full bg-white/75" />
                </span>
              }
            />
          </div>
          <div {...hold} className="absolute right-20 bottom-8">
            <JourneyControls index={index} playing={playing} onTogglePlay={() => setPlaying(!playing)} onSelect={setIndex} />
          </div>
        </div>
      </div>
    </section>
  )
}

function useWindowHeight() {
  return useSyncExternalStore(subscribeToResize, () => window.innerHeight)
}

function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange)
  return () => window.removeEventListener("resize", onChange)
}
