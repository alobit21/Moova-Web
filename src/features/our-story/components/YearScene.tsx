import type { CSSProperties } from "react"
import type { VideoClip } from "@/components/brand/VideoLightbox"
import { cn } from "@/lib/utils"
import type { YearChapter } from "../data/content"
import { CollageItem } from "./CollageItem"
import { MaskedLines } from "./MaskedLines"
import { Milestones } from "./Milestones"

/** open: shown without moving, as the first year is. Undefined: hidden. */
export type SceneState = "open" | "entering" | "leaving" | undefined

interface YearSceneProps {
  chapter: YearChapter
  state: SceneState
  /** 1 when the journey moves to a later year, -1 when it goes back */
  direction: 1 | -1
  id: string
  labelledBy: string
  onPlay: (video: VideoClip) => void
}

/** One year on the 1440 x 960 stage: its text on the left over the giant year, its collage on the right. */
export function YearScene({ chapter, state, direction, id, labelledBy, onPlay }: YearSceneProps) {
  const { year, label, title, headline, story, milestones, dark, bigYear, stat, collage } = chapter

  return (
    <div
      id={id}
      role="tabpanel"
      aria-labelledby={labelledBy}
      data-state={state}
      inert={state === undefined || state === "leaving"}
      style={{ "--direction": direction } as CSSProperties}
      className={cn("year-scene absolute inset-0", dark ? "text-white" : "text-ink")}
    >
      <span
        style={{ left: bigYear.x, top: bigYear.y }}
        className={cn("big-year absolute origin-bottom-left text-[380px] leading-[0.9] font-bold tracking-[-0.06em]", bigYear.className)}
        aria-hidden
      >
        {year}
      </span>

      {collage.map((piece, index) => (
        <div key={index} data-depth={piece.depth} className="absolute" style={{ left: piece.x - piece.width / 2, top: piece.y - piece.height / 2 }}>
          <div style={{ rotate: `${piece.tilt ?? 0}deg` }}>
            <CollageItem piece={piece} onPlay={onPlay} />
          </div>
        </div>
      ))}

      {stat && (
        <p data-depth="front" className="absolute top-[140px] left-[720px] font-bold">
          <span className="block text-[200px] leading-[0.9] tracking-[-0.06em]">{stat.value}</span>
          <span className="mt-1 block text-[24px] font-semibold text-surface-merchant-strong">{stat.caption}</span>
        </p>
      )}

      <div className="absolute top-[160px] left-20 flex w-[560px] flex-col gap-5">
        <p className={cn("story-line text-eyebrow leading-none font-bold uppercase", dark ? "text-surface-merchant-strong" : "text-brand-primary")} style={{ "--line": 0 } as CSSProperties}>
          {label}
        </p>
        <p className="story-line text-[24px] leading-tight font-semibold" style={{ "--line": 1 } as CSSProperties}>
          {title}
        </p>
        <h3 className="text-[56px] leading-[1.02] font-bold tracking-[-0.03em]">
          <MaskedLines from={2}>{headline}</MaskedLines>
        </h3>
        <p className={cn("text-[20px] leading-normal", dark ? "text-surface-merchant-strong" : "text-ink-soft")}>
          <MaskedLines from={6}>{story}</MaskedLines>
        </p>
        <Milestones items={milestones} />
      </div>
    </div>
  )
}
