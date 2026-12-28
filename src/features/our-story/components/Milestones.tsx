import type { CSSProperties } from "react"
import { Check } from "lucide-react"

/** What the year achieved, as ticked pills. */
export function Milestones({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <li
          key={item}
          style={{ "--line": index } as CSSProperties}
          className="milestone flex items-center gap-1.5 rounded-full border-2 border-ink bg-white py-1.5 pr-3.5 pl-2.5 text-[13.5px] leading-tight font-semibold text-ink"
        >
          <Check className="size-4 shrink-0 text-trust" strokeWidth={3} aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  )
}
