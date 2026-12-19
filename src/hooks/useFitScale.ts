import { useLayoutEffect, useRef, useState } from "react"

/**
 * Scale that fits a composition drawn `designWidth` wide into the element's width: below it the
 * composition shrinks as a whole, from it up it shows at full size. Under `minWidth` the layout
 * reflows instead, so the scale stays 1.
 *
 * Apply it as the `zoom` property itself: Chrome doesn't recompute `zoom: var(--x)` when only the
 * variable changes.
 */
export function useFitScale<T extends HTMLElement>(designWidth: number, minWidth = 0) {
  const ref = useRef<T>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      const width = element.clientWidth
      setScale(width < minWidth ? 1 : Math.min(1, width / designWidth))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [designWidth, minWidth])

  return [ref, scale] as const
}
