import type { CSSProperties } from "react"
import type { Picture } from "../data/content"

interface PolaroidProps {
  picture: Picture
  caption: string
  style?: CSSProperties
}

/** An instant photo held up by a strip of tape. */
export function Polaroid({ picture, caption, style }: PolaroidProps) {
  return (
    <figure style={style} className="relative flex flex-col rounded-md border-2 border-ink bg-white p-2.5 pb-0 shadow-ink">
      <span className="absolute -top-4 left-1/2 h-[27px] w-[90px] -translate-x-1/2 -rotate-3 bg-surface-merchant-strong/90" aria-hidden />
      <img
        src={picture.src}
        alt={picture.alt}
        draggable={false}
        className="min-h-0 w-full flex-1 object-cover"
        style={{ objectPosition: picture.focus }}
      />
      <figcaption className="flex h-10 shrink-0 items-center text-[15px] whitespace-nowrap text-ink">{caption}</figcaption>
    </figure>
  )
}
