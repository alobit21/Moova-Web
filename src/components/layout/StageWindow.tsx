import type { ReactNode } from "react"
import { useFitScale } from "@/hooks/useFitScale"
import { cn } from "@/lib/utils"

/** A rectangle on a stage, in the stage's pixels. */
export interface StageView {
  left: number
  top: number
  width: number
  height: number
}

interface StageWindowProps {
  /** The full stage the children are drawn on */
  stage: { width: number; height: number }
  /** The part of the stage to show; it is scaled down as a whole to fit the window's width */
  view: StageView
  className?: string
  /** For a second window on the same stage, so its content is not announced twice */
  "aria-hidden"?: boolean
  children: ReactNode
}

/**
 * Shows one part of a stage drawn at design size, scaled to the available width. Used on phones,
 * where a hero's scene cannot sit around the text and is shown under it instead.
 */
export function StageWindow({ stage, view, className, "aria-hidden": ariaHidden, children }: StageWindowProps) {
  const [ref, fit] = useFitScale<HTMLDivElement>(view.width)

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      style={{ height: view.height * fit }}
      aria-hidden={ariaHidden}
    >
      <div
        className="absolute"
        style={{ zoom: fit, left: -view.left, top: -view.top, width: stage.width, height: stage.height }}
      >
        {children}
      </div>
    </div>
  )
}
