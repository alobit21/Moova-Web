import { useEffect, useRef, useState } from "react"
import { Check, Link2 } from "lucide-react"
import { pillButton } from "@/components/brand/pill-button"
import { copyText } from "@/lib/copy-text"

/** How long "Link copied" shows on the button. */
const COPIED_MS = 2000

/** Copies the address of the parcel's tracking page. */
export function CopyLinkButton({ path }: { path: string }) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  async function copy() {
    if (!(await copyText(window.location.origin + path))) return
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  return (
    <button type="button" onClick={copy} className={pillButton({ variant: "secondary", size: "md", className: "cursor-pointer" })}>
      <span aria-live="polite">{copied ? "Link copied" : "Copy tracking link"}</span>
      {copied ? <Check className="size-5" aria-hidden /> : <Link2 className="size-5 -rotate-45" aria-hidden />}
    </button>
  )
}
