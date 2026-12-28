import type { ReactNode } from "react"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"
import type { StoryPicture, StoryVideo } from "../data/content"

interface StoryTileProps {
  picture: StoryPicture
  onPlay: (video: StoryVideo) => void
  /** The label card in the picture's corner */
  caption?: ReactNode
  /** Size, corners and shadow */
  className?: string
}

/** A story's picture with the play button. A filmed story plays on click; a photo only looks the part. */
export function StoryTile({ picture, onPlay, caption, className }: StoryTileProps) {
  const { src, alt, focus, video } = picture
  const frame = cn("group relative block overflow-hidden border-2 border-ink bg-ink text-left", className)

  const content = (
    <>
      <img src={src} alt={alt} draggable={false} className="absolute inset-0 size-full object-cover" style={{ objectPosition: focus }} />
      <span className="absolute inset-0 bg-linear-to-t from-ink/60 to-transparent to-45%" aria-hidden />
      <span
        className="absolute top-1/2 left-1/2 grid size-[72px] -translate-1/2 place-items-center rounded-full border-2 border-ink bg-white text-ink shadow-ink transition-[scale] duration-300 ease-spring group-[button]:group-hover:scale-110"
        aria-hidden
      >
        <Play className="ml-0.5 size-6" />
      </span>
      {caption && (
        <span className="absolute bottom-5 left-5 max-w-[calc(100%-2.5rem)] rounded-2xl border-2 border-ink bg-white px-4 py-2.5">{caption}</span>
      )}
    </>
  )

  if (!video) return <div className={frame}>{content}</div>

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      aria-label={`Play video: ${video.title}`}
      className={cn(frame, "cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-reward")}
    >
      {content}
    </button>
  )
}

/** The name and a line about the story, for a tile's caption. */
export function TileCaption({ name, text }: { name: string; text: string }) {
  return (
    <>
      <span className="block text-label font-bold text-ink">{name}</span>
      <span className="mt-0.5 block text-body-sm text-ink-soft">{text}</span>
    </>
  )
}
