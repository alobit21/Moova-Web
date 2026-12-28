import type { ReactNode } from "react"
import { Box } from "lucide-react"
import { cn } from "@/lib/utils"
import { MOOVA_UPDATES, type BoardColumn, type StoryChapter } from "../data/content"

/** The customers' messages tilt a little, each its own way. */
const MESSAGE_TILTS = ["rotate-1", "-rotate-1", "rotate-1"]

/** The Rona Shop story as a board: the orders, what customers say, and Moova's live updates. */
export function RonaBoard({ chapter }: { chapter: StoryChapter }) {
  return (
    <div className="grid items-center rounded-[28px] border-2 border-ink bg-surface-merchant p-3 sm:p-8 lg:grid-cols-[minmax(0,338fr)_minmax(0,300fr)_minmax(0,338fr)] lg:gap-x-[clamp(24px,4vw,58px)] lg:px-10">
      <Column id="orders" title="The order rush" chapter={chapter}>
        <ul className="grid gap-2.5">
          {chapter.orders.map((status, index) => (
            <li key={index} className="flex min-h-[58px] items-center justify-between gap-2 rounded-2xl border-2 border-ink bg-white px-3 py-2 sm:pr-3.5 sm:pl-4">
              <span className="text-label font-bold whitespace-nowrap text-ink">Order 0{index + 1}</span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-2 py-1 text-label-sm font-semibold whitespace-nowrap transition-colors duration-500",
                  status.tone
                )}
              >
                <span className="size-2 shrink-0 rounded-full bg-trust" aria-hidden />
                {status.label}
              </span>
            </li>
          ))}
        </ul>
      </Column>

      <Column id="customers" title={chapter.messagesTitle} chapter={chapter}>
        <ul className="grid gap-4">
          {chapter.messages.map((message, index) => (
            <li
              key={message}
              className={cn(
                "rounded-[20px] rounded-bl-[3px] border-2 border-ink bg-white px-5 py-4 text-body text-ink animate-in fade-in-0 duration-500",
                MESSAGE_TILTS[index]
              )}
            >
              {message}
            </li>
          ))}
        </ul>
      </Column>

      <Column id="moova" title="With Moova" chapter={chapter}>
        <ul className="grid gap-3.5">
          {MOOVA_UPDATES.map(({ title, text, tone }) => (
            <li key={title} className="flex gap-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_-8px_rgb(20_39_94/0.22)]">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-[10px] text-ink", tone)}>
                <Box className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-2 text-[15px] leading-5 font-semibold text-ink">
                  {title} <span className="text-body-sm font-normal text-ink-muted">Live</span>
                </p>
                <p className="mt-1 text-body-sm text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Column>
    </div>
  )
}

interface ColumnProps {
  id: BoardColumn
  title: string
  chapter: StoryChapter
  children: ReactNode
}

/**
 * From lg the columns sit side by side and those the chapter isn't about fade back. Below it they
 * share one place and only the chapter's column shows, so the board keeps its height.
 */
function Column({ id, title, chapter, children }: ColumnProps) {
  return (
    <div
      className={cn(
        "transition-opacity duration-[550ms] ease-[cubic-bezier(0.65,0,0.35,1)] max-lg:col-start-1 max-lg:row-start-1",
        chapter.phoneColumn !== id && "max-lg:invisible max-lg:opacity-0",
        !chapter.focus.includes(id) && "lg:opacity-40"
      )}
    >
      <h3 className="mb-3 text-label-sm font-semibold text-brand-primary uppercase">{title}</h3>
      {children}
    </div>
  )
}
