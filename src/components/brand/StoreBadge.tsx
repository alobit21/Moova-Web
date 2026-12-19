import { cn } from "@/lib/utils"
import { AppleGlyph, GooglePlayGlyph } from "./glyphs"
import { SmartLink } from "./SmartLink"

const STORES = {
  googlePlay: { glyph: GooglePlayGlyph, kicker: "GET IT ON", name: "Google Play", glyphClass: "size-6" },
  appStore: { glyph: AppleGlyph, kicker: "Download on the", name: "App Store", glyphClass: "size-6 text-white" },
} as const

interface StoreBadgeProps {
  store: keyof typeof STORES
  href: string | undefined
  className?: string
}

export function StoreBadge({ store, href, className }: StoreBadgeProps) {
  const { glyph: Glyph, kicker, name, glyphClass } = STORES[store]

  return (
    <SmartLink
      href={href}
      aria-label={`${kicker} ${name}`}
      className={cn(
        "inline-flex h-[60px] items-center gap-3 rounded-xl bg-ink px-5 text-white motion-lift sm:h-[70px] sm:px-6",
        className
      )}
    >
      <Glyph className={glyphClass} />
      <span className="flex flex-col leading-none">
        <span className="text-label-sm font-medium">{kicker}</span>
        <span className="mt-1 text-[20px] font-semibold tracking-tight sm:text-[23px]">{name}</span>
      </span>
    </SmartLink>
  )
}
