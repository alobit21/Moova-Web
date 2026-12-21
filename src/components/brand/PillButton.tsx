import type { ComponentProps } from "react"
import type { VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { pillButton } from "./pill-button"
import { SmartLink } from "./SmartLink"

type PillButtonProps = ComponentProps<typeof SmartLink> & VariantProps<typeof pillButton>

export function PillButton({ variant, size, className, ...rest }: PillButtonProps) {
  return <SmartLink className={cn(pillButton({ variant, size }), className)} {...rest} />
}
