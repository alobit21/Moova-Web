import { useEffect, useRef, useState } from "react"

/** True while a sticky element sits at its pinned position, `pinTop` pixels from the top of the screen. */
export function usePinned<T extends HTMLElement>(pinTop: number) {
  const ref = useRef<T>(null)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const update = () => {
      const element = ref.current
      if (element) setPinned(element.getBoundingClientRect().top <= pinTop + 0.5)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [pinTop])

  return [ref, pinned] as const
}
