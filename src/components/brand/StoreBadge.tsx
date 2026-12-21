import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { AppleGlyph, BrandPlayGlyph, GooglePlayGlyph } from "./glyphs"
import { SmartLink } from "./SmartLink"

const STORES = {
  googlePlay: { storeGlyph: GooglePlayGlyph, brandGlyph: BrandPlayGlyph, kicker: "GET IT ON", name: "Google Play" },
  appStore: { storeGlyph: AppleGlyph, brandGlyph: AppleGlyph, kicker: "Download on the", name: "App Store" },
} as const

/** dark: ink badge for light sections. light: white badge with the ink border, for blue and ink sections. */
const storeBadge = cva(
  "inline-flex shrink-0 items-center gap-3 rounded-xl px-5 whitespace-nowrap motion-lift sm:px-6",
  {
    variants: {
      tone: {
        dark: "h-[60px] bg-ink text-white sm:h-[70px]",
        // The border sits outside the dark badge's box, as in the design
        light: "h-[65px] border-2 border-ink bg-white text-ink sm:h-[75px]",
      },
      size: {
        md: "",
        lg: "sm:pr-[22px]",
      },
    },
    defaultVariants: { tone: "dark", size: "md" },
  }
)

/** md: the store name at 23px (Home, Sellers). lg: at 25px, a little further from the kicker, with a tighter right edge (Riders). */
const storeName = cva("font-semibold tracking-tight", {
  variants: {
    size: {
      md: "mt-1 text-[20px] sm:text-[23px]",
      lg: "mt-1.5 text-[22px] sm:text-[25px]",
    },
  },
  defaultVariants: { size: "md" },
})

interface StoreBadgeProps {
  store: keyof typeof STORES
  href: string | undefined
  tone?: "dark" | "light"
  size?: "md" | "lg"
  /** store: the stores' own glyph colours. brand: the Google Play triangle in Moova's colours (Riders). */
  palette?: "store" | "brand"
  className?: string
}

export function StoreBadge({ store, href, tone, size, palette = "store", className }: StoreBadgeProps) {
  const { storeGlyph, brandGlyph, kicker, name } = STORES[store]
  const Glyph = palette === "brand" ? brandGlyph : storeGlyph

  return (
    <SmartLink href={href} aria-label={`${kicker} ${name}`} className={cn(storeBadge({ tone, size }), className)}>
      <Glyph className="size-6" />
      <span className="flex flex-col leading-none">
        <span className="text-label-sm font-medium">{kicker}</span>
        <span className={storeName({ size })}>{name}</span>
      </span>
    </SmartLink>
  )
}
