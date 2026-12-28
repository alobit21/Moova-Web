import type { ComponentProps } from "react"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { YEAR_CHAPTERS } from "../data/content"

interface JourneyControlsProps {
  index: number
  playing: boolean
  onTogglePlay: () => void
  onSelect: (index: number) => void
  className?: string
}

/** Pause or play, how far along the journey is, and the way to the year before and after. */
export function JourneyControls({ index, playing, onTogglePlay, onSelect, className }: JourneyControlsProps) {
  const count = YEAR_CHAPTERS.length

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <RoundButton aria-label={playing ? "Pause automatic play" : "Play automatically"} onClick={onTogglePlay}>
        {playing ? <Pause className="size-5 fill-current" aria-hidden /> : <Play className="ml-0.5 size-5 fill-current" aria-hidden />}
      </RoundButton>
      <span className={cn("text-label font-bold tabular-nums", YEAR_CHAPTERS[index].dark ? "text-white" : "text-ink")}>
        {`0${index + 1} / 0${count}`}
      </span>
      <RoundButton aria-label="Previous year" disabled={index === 0} onClick={() => onSelect(index - 1)}>
        <ArrowLeft className="size-5" aria-hidden />
      </RoundButton>
      <RoundButton aria-label="Next year" disabled={index === count - 1} onClick={() => onSelect(index + 1)}>
        <ArrowRight className="size-5" aria-hidden />
      </RoundButton>
    </div>
  )
}

function RoundButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="grid size-12 cursor-pointer place-items-center rounded-full border-2 border-ink bg-white text-ink shadow-ink motion-press focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-reward disabled:pointer-events-none disabled:opacity-35"
      {...props}
    />
  )
}
