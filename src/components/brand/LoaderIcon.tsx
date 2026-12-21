import { forwardRef } from "react"
import { Loader, type LucideProps } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * The Loader icon as the site shows it everywhere: it spins for 5s, rests for 3s, and starts again
 * (animate-loader-cycle). Use it wherever the Loader glyph appears; it stands in for lucide's Loader.
 */
export const LoaderIcon = forwardRef<SVGSVGElement, LucideProps>(function LoaderIcon({ className, ...props }, ref) {
  return <Loader ref={ref} className={cn("animate-loader-cycle motion-reduce:animate-none", className)} {...props} />
})
