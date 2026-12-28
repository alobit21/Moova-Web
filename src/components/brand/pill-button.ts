import { cva } from "class-variance-authority"

/**
 * The bordered pill with the ink offset shadow: grows on hover, presses in on click (motion-press).
 * Exported for the pill drawn on a <button>, such as a form's submit.
 */
export const pillButton = cva(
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
        /* On the dark sections: no outline, no shadow */
        light: "border-white bg-white text-brand-primary shadow-none!",
      },
      size: {
        sm: "h-10 px-4 text-body-sm shadow-ink-sm",
        md: "h-12 px-5 text-label",
        lg: "h-14 px-8 text-[17px]",
      },
    },
    defaultVariants: { variant: "primary", size: "lg" },
  }
)
