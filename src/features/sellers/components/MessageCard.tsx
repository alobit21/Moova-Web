import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import type { SceneMessage } from "../data/hero"

/** A buyer's DM as it lands: avatar, handle, the platform it came from and the message. */
export function MessageCard({ message, style }: { message: SceneMessage; style?: CSSProperties }) {
  const { initial, name, platform, platformTone, text } = message

  return (
    <div
      style={style}
      className="absolute flex items-center gap-2.5 rounded-[16px] rounded-bl-[4px] border-2 border-ink bg-white py-2.5 pr-5 pl-2.5 shadow-ink"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-feed-pink text-label-sm font-bold text-ink" aria-hidden>
        {initial}
      </span>
      <span className="flex flex-col whitespace-nowrap text-ink">
        <span className="flex items-center gap-1.5">
          <span className="text-[13px] leading-4 font-bold">{name}</span>
          <span className={cn("rounded-full px-1.5 text-[9px] leading-[13px] font-semibold", platformTone)}>{platform}</span>
        </span>
        <span className="mt-px text-[13px] leading-5">{text}</span>
      </span>
    </div>
  )
}
