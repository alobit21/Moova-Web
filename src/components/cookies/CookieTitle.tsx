import { Cookie } from "lucide-react"

/** A cookie card heading, with the cookie in its gold circle. */
export function CookieTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="flex items-center gap-2.5 text-[17px] leading-tight font-semibold text-ink">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-reward">
        <Cookie className="size-4.5" strokeWidth={1.8} aria-hidden />
      </span>
      {children}
    </h2>
  )
}
