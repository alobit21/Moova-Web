import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { AppleGlyph, GooglePlayGlyph } from "./glyphs"
import { SmartLink } from "./SmartLink"

const STORES = {
  googlePlay: { glyph: GooglePlayGlyph, kicker: "GET IT ON", name: "Google Play" },
  appStore: { glyph: AppleGlyph, kicker: "Download on the", name: "App Store" },
} as const

/** dark: ink badge for light sections. light: white badge with the ink border, for blue and ink sections. */
const storeBadge = cva(
  "inline-flex items-center gap-3 rounded-xl px-5 motion-lift sm:px-6",
  {
    variants: {
      tone: {
        dark: "h-[60px] bg-ink text-white sm:h-[70px]",
        // The border sits outside the dark badge's box, as in the design
        light: "h-[65px] border-2 border-ink bg-white text-ink sm:h-[75px]",
      },
    },
    defaultVariants: { tone: "dark" },
  }
)

interface StoreBadgeProps {
  store: keyof typeof STORES
  href: string | undefined
  tone?: "dark" | "light"
  className?: string
}

export function StoreBadge({ store, href, tone, className }: StoreBadgeProps) {
  const { glyph: Glyph, kicker, name } = STORES[store]

  return (
    <SmartLink href={href} aria-label={`${kicker} ${name}`} className={cn(storeBadge({ tone }), className)}>
      <Glyph className="size-6" />
      <span className="flex flex-col leading-none">
        <span className="text-label-sm font-medium">{kicker}</span>
        <span className="mt-1 text-[20px] font-semibold tracking-tight sm:text-[23px]">{name}</span>
      </span>
    </SmartLink>
  )
}
