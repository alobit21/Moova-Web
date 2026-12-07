import { useEffect, useState } from "react"
import type { ContentsItem } from "@/features/legal/data/termsSections"

interface OnThisPageProps {
  items: ContentsItem[]
}

function markerFor(id: string) {
  if (id === "introduction") return "A"
  if (id === "acceptance") return "–"
  return id.replace("section-", "")
}

/** Table of contents that highlights the section currently in view. Collapses into a toggle on small screens. */
export function OnThisPage({ items }: OnThisPageProps) {
  const [activeId, setActiveId] = useState(items[0]?.id)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        const currentSection = visibleSections[visibleSections.length - 1]
        if (currentSection) setActiveId(currentSection.target.id)
      },
      { rootMargin: "-15% 0px -75% 0px" },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  return (
    <aside className="contents-sidebar">
      <button
        aria-expanded={menuOpen}
        className="contents-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span>On this page</span>
        <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
      </button>
      <nav aria-label="On this page" className={`contents-nav${menuOpen ? " is-open" : ""}`}>
        {items.map(({ id, label }) => (
          <a
            aria-current={activeId === id ? "location" : undefined}
            className={activeId === id ? "is-active" : ""}
            href={`#${id}`}
            key={id}
            onClick={() => setMenuOpen(false)}
          >
            <span className="contents-marker" aria-hidden="true">
              {markerFor(id)}
            </span>
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </aside>
  )
}
