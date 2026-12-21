import { useEffect, useState } from "react"
import { copyText } from "@/lib/copy-text"
import type { ContactWay } from "../data/content"

/** How long "Copied" shows before the note comes back. */
const COPIED_MS = 2000

const CARD =
  "flex w-full items-start gap-5 rounded-[24px] border-2 border-line bg-white p-6 text-left motion-lift"

/** One way to reach the team. A card with something to copy copies it when tapped. */
export function ContactWayCard({ way }: { way: ContactWay }) {
  const { icon: Icon, title, value, note, copy } = way
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), COPIED_MS)
    return () => clearTimeout(timer)
  }, [copied])

  const body = (
    <>
      <span className="grid size-12 shrink-0 place-items-center rounded-[12px] bg-surface-merchant-strong text-ink" aria-hidden>
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-label font-bold text-ink">{title}</span>
        <span className="mt-1 block text-body-lg break-words text-brand-primary">{value}</span>
        <span className="mt-1 block text-label-sm text-ink-muted" aria-live="polite">
          {copied ? "Copied" : note}
        </span>
      </span>
    </>
  )

  if (!copy) return <div className={CARD}>{body}</div>

  return (
    <button
      type="button"
      onClick={async () => setCopied(await copyText(value))}
      className={CARD}
    >
      {body}
    </button>
  )
}
