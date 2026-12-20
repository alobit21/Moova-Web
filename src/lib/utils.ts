import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/*
 * tailwind-merge only knows Tailwind's own scales. Without the theme's custom ones it reads a size
 * such as `text-label` as a colour and drops `text-white` next to it (and the other way round), so the
 * Moova Foundations scales from index.css are registered here.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-hero",
        "display-h1",
        "heading-h2",
        "heading-h3",
        "heading-h4",
        "stat",
        "mobile-hero",
        "mobile-h2",
        "body-lg",
        "body",
        "body-sm",
        "label",
        "label-sm",
        "eyebrow",
      ],
      shadow: ["ink-sm", "ink", "ink-lg", "ink-panel", "float"],
      container: ["page"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
