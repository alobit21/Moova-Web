import { useEffect, useRef, useState, type CSSProperties } from "react"

interface MaskedLinesProps {
  children: string
  /** Where the first of these lines comes in the order of the scene's text */
  from: number
}

/**
 * Text cut into the lines it wraps to, so each can rise from behind its own edge when its year opens.
 * It waits for the font, so the lines break where the drawn text does.
 */
export function MaskedLines({ children: text, from }: MaskedLinesProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [lines, setLines] = useState<string[] | null>(null)

  useEffect(() => {
    let cancelled = false
    document.fonts.ready.then(() => {
      if (!cancelled && ref.current) setLines(readLines(ref.current))
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (!lines) {
    return (
      <span ref={ref} className="block">
        {text.split(" ").map((word, index) => (
          <span key={index}>{word} </span>
        ))}
      </span>
    )
  }

  return lines.map((line, index) => (
    // The padding keeps the letters' tails inside the mask
    <span key={index} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
      <span className="story-line block whitespace-nowrap" style={{ "--line": from + index } as CSSProperties}>
        {line}{" "}
      </span>
    </span>
  ))
}

function readLines(element: HTMLElement) {
  const lines: string[] = []
  let top: number | null = null
  for (const word of element.children as HTMLCollectionOf<HTMLElement>) {
    if (word.offsetTop !== top) lines.push("")
    top = word.offsetTop
    lines[lines.length - 1] += word.textContent
  }
  return lines.map((line) => line.trim())
}
