import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import type { SmsMessage } from "./sms-messages"

interface SmsCardProps {
  message: SmsMessage
  /** The tracking number, shown as a chip under the text */
  code?: string
  /** The MOOVA sender row with the time; the steps card shows the update alone */
  sender?: boolean
  className?: string
  style?: CSSProperties
}

/** An SMS from MOOVA as the buyer's phone shows it: sender and time, the update, its text. */
export function SmsCard({ message, code, sender = true, className, style }: SmsCardProps) {
  const Icon = message.icon

  return (
    <article
      style={style}
      className={cn("rounded-[18px] border border-line bg-white px-5 py-4 shadow-float", className)}
    >
      {sender && (
        <header className="mb-2.5 flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-body-sm font-bold text-ink">
            <span className="grid size-6 place-items-center rounded-md bg-brand-primary text-body-sm font-bold text-white" aria-hidden>
              M
            </span>
            MOOVA
          </p>
          <p className="text-label-sm font-semibold text-ink-muted">SMS · {message.time}</p>
        </header>
      )}
      <h4 className="flex items-center gap-2 text-[20px] leading-[26px] font-semibold text-ink">
        <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", message.iconTone)} aria-hidden>
          <Icon className="size-3.5" strokeWidth={2.5} />
        </span>
        {message.title}
      </h4>
      <p className="mt-2 text-body-sm leading-5 text-ink-soft">{message.text}</p>
      {code && (
        <p className="mt-3 inline-flex rounded-lg bg-surface-muted px-2 py-0.5 text-label-sm font-bold text-brand-primary">
          {code}
        </p>
      )}
    </article>
  )
}
