import type { ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { SmartLink } from "./SmartLink"

/** The bordered pill with the ink offset shadow: grows on hover, presses in on click (motion-press). */
const pillButton = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full border-2 border-ink font-semibold whitespace-nowrap",
    "shadow-ink motion-press",
    "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-action",
  ],
  {
    variants: {
      variant: {
        primary: "bg-action text-white hover:bg-action-hover",
        secondary: "bg-white text-ink",
      },
      size: {
        md: "h-12 px-5 text-label",
        lg: "h-14 px-8 text-[17px]",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  }
)

type PillButtonProps = ComponentProps<typeof SmartLink> & VariantProps<typeof pillButton>

export function PillButton({ variant, size, className, ...rest }: PillButtonProps) {
  return <SmartLink className={cn(pillButton({ variant, size }), className)} {...rest} />
}
