import { Play } from "lucide-react"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import type { VideoClip } from "@/components/brand/VideoLightbox"
import { cn } from "@/lib/utils"
import type { CollagePiece } from "../data/content"
import { Polaroid } from "./Polaroid"

/** The bezel takes this share of a framed phone's width (see PhoneFrame). */
const PHONE_SCREEN_SHARE = 280 / 304

const NOTE_SHAPES = {
  strip: "rounded-md bg-surface-merchant-strong",
  pill: "rounded-full bg-white",
  badge: "rounded-full bg-white",
}

/** A filmed piece lifts when hovered, to show it can be played. */
const FILMED_HOVER =
  "transition-[translate,rotate,filter] duration-300 ease-spring hover:-translate-y-1.5 hover:-rotate-1 hover:drop-shadow-[0_18px_28px_rgb(20_39_94/0.28)]"

interface CollageItemProps {
  piece: CollagePiece
  onPlay: (video: VideoClip) => void
}

/** One piece of a year's collage, at its own size: an instant photo, a labelled photo or video, an app screen or a note. */
export function CollageItem({ piece, onPlay }: CollageItemProps) {
  const size = { width: piece.width, height: piece.height }

  switch (piece.kind) {
    case "polaroid":
      return <Polaroid picture={piece.picture} caption={piece.caption} style={size} />

    case "note":
      return (
        <p
          style={size}
          className={cn(
            "grid place-items-center border-2 border-ink text-label font-semibold whitespace-nowrap text-ink shadow-ink",
            NOTE_SHAPES[piece.shape]
          )}
        >
          {piece.text}
        </p>
      )

    case "phone":
      return <PhoneCard piece={piece} onPlay={onPlay} />

    case "photo":
      return <PhotoCard piece={piece} size={size} onPlay={onPlay} />
  }
}

interface PhoneCardProps {
  piece: Extract<CollagePiece, { kind: "phone" }>
  onPlay: (video: VideoClip) => void
}

/** An app screen in its phone, with its label; a filmed one plays on click. */
function PhoneCard({ piece, onPlay }: PhoneCardProps) {
  const { picture, caption, video, faded } = piece

  return (
    <figure className={cn("relative w-max", video && FILMED_HOVER)}>
      <PhoneFrame src={picture.src} alt={picture.alt} width={piece.width * PHONE_SCREEN_SHARE} className={cn(faded && "opacity-70")} />
      <figcaption className="absolute -top-3.5 left-3.5 rounded-full bg-ink px-3 py-1 text-body-sm font-semibold whitespace-nowrap text-white">
        {caption}
      </figcaption>
      {video && (
        <button
          type="button"
          onClick={() => onPlay(video)}
          aria-label={`Play video: ${video.title}`}
          className="absolute inset-0 cursor-pointer rounded-[32px] focus-visible:outline-4 focus-visible:outline-reward"
        >
          <PlayBadge className="top-7 right-5" />
        </button>
      )}
    </figure>
  )
}

function PlayBadge({ className }: { className: string }) {
  return (
    <span className={cn("absolute grid size-[52px] place-items-center rounded-full border-2 border-ink bg-white text-action", className)} aria-hidden>
      <Play className="ml-0.5 size-5" />
    </span>
  )
}

interface PhotoCardProps {
  piece: Extract<CollagePiece, { kind: "photo" }>
  size: { width: number; height: number }
  onPlay: (video: VideoClip) => void
}

/** A photo with its label; a filmed one plays on click. */
function PhotoCard({ piece, size, onPlay }: PhotoCardProps) {
  const { picture, caption, video } = piece
  const frame = "relative block overflow-hidden rounded-[22px] border-2 border-ink bg-ink shadow-ink"

  const content = (
    <>
      <img src={picture.src} alt={picture.alt} draggable={false} className="size-full object-cover" style={{ objectPosition: picture.focus }} />
      <span className="absolute bottom-3 left-3 flex h-8 items-center rounded-full border-2 border-ink bg-white px-3 text-[13.5px] font-semibold whitespace-nowrap text-ink">
        {caption}
      </span>
    </>
  )

  if (!video) {
    return (
      <div style={size} className={frame}>
        {content}
      </div>
    )
  }

  return (
    <button
      type="button"
      style={size}
      onClick={() => onPlay(video)}
      aria-label={`Play video: ${video.title}`}
      className={cn(frame, FILMED_HOVER, "cursor-pointer focus-visible:outline-4 focus-visible:outline-reward")}
    >
      {content}
      <PlayBadge className="top-3 right-3" />
    </button>
  )
}
