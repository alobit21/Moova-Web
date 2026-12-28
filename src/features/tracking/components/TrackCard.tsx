import { useEffect, useState, type FormEvent } from "react"
import { ArrowRight, LoaderCircle, MessageSquare, Package } from "lucide-react"
import { cn } from "@/lib/utils"
import { EXAMPLE_NUMBER } from "@/components/brand/sms-messages"

/** Moova tracking numbers start with M (MOV-…), as the previous tracking form checked. */
const TRACKING_NUMBER_PATTERN = /^M[\w-]+$/i

interface TrackCardProps {
  /** Tracks the number entered. Without it the card is a picture of the form (step 2). */
  onTrack?: (number: string) => void
  /** A number to start with, from a tracking link */
  initialNumber?: string
  searching?: boolean
  /** Why the last search failed */
  error?: string | null
  id?: string
  className?: string
}

/** "Track your parcel": the MOV- number field, the Track button and where to find the number. */
export function TrackCard({ onTrack, initialNumber = "", searching = false, error, id, className }: TrackCardProps) {
  const [value, setValue] = useState(initialNumber)
  const [invalid, setInvalid] = useState(false)
  const live = Boolean(onTrack)

  useEffect(() => setValue(initialNumber), [initialNumber])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!onTrack || searching) return
    const number = value.replace(/\s+/g, "").toUpperCase()
    const valid = TRACKING_NUMBER_PATTERN.test(number)
    setInvalid(!valid)
    if (valid) onTrack(number)
  }

  const message = invalid ? "Enter a valid tracking number starting with 'M'." : error

  return (
    <div id={id} className={cn("rounded-[28px] border-2 border-ink bg-white p-6 shadow-ink md:p-7", className)}>
      <h2 className="text-[24px] leading-[1.15] font-bold tracking-[-0.03em] text-ink md:text-[26px]">Track your parcel</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex h-[52px] items-center gap-3 rounded-[12px] border-2 border-action bg-surface-muted px-4 sm:flex-1 focus-within:bg-white">
          <Package className="size-[18px] shrink-0 text-brand-primary" strokeWidth={2.25} aria-hidden />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={EXAMPLE_NUMBER}
            readOnly={!live}
            tabIndex={live ? undefined : -1}
            aria-label="Tracking number"
            aria-invalid={Boolean(message)}
            aria-describedby={message ? `${id}-message` : undefined}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-label font-semibold text-ink outline-none placeholder:text-ink-muted"
          />
        </label>
        <button
          type="submit"
          tabIndex={live ? undefined : -1}
          disabled={searching}
          className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-ink bg-action px-6 text-label font-semibold text-white shadow-ink motion-press hover:bg-action-hover focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-action disabled:opacity-85"
        >
          {searching ? (
            <>
              Tracking <LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />
            </>
          ) : (
            <>
              Track <ArrowRight className="size-5" aria-hidden />
            </>
          )}
        </button>
      </form>
      {message ? (
        <p id={`${id}-message`} role="alert" className="mt-[17px] text-body-sm font-medium text-destructive">
          {message}
        </p>
      ) : (
        <p className="mt-4 flex gap-2 text-body-sm leading-5 text-ink-soft">
          <MessageSquare className="mt-[3px] size-4 shrink-0 text-brand-primary" strokeWidth={2.25} aria-hidden />
          Your tracking number is in the SMS from MOOVA. It starts with MOV-. You can also just tap the link in that
          SMS.
        </p>
      )}
    </div>
  )
}
