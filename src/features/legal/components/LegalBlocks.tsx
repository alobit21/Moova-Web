import type { ReactNode } from "react"
import type { Clause } from "@/features/legal/data/termsSections"

interface ClauseListProps {
  clauses: Clause[]
  prefix: string
  startAt?: number
}

/** Numbered clauses; a clause with sub-clauses shows them as a), b), c)... */
export function ClauseList({ clauses, prefix, startAt = 1 }: ClauseListProps) {
  return (
    <ol className="clause-list">
      {clauses.map((clause, index) => {
        const text = typeof clause === "string" ? clause : clause.text
        const subclauses = typeof clause === "string" ? [] : clause.subclauses

        return (
          <li key={`${prefix}-${index + 1}`}>
            <span className="clause-number">
              {prefix}
              {index + startAt}
            </span>
            <div className="clause-content">
              <p>{text}</p>
              {subclauses.length ? (
                <div className="subclause-list">
                  {subclauses.map((subclause, subclauseIndex) => (
                    <div className="subclause-item" key={`${index}-${subclauseIndex}`}>
                      <span className="subclause-label">{String.fromCharCode(97 + subclauseIndex)})</span>
                      <p>{subclause}</p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

interface LegalSectionProps {
  id: string
  label: string
  number?: number
  part?: string
  children: ReactNode
}

export function LegalSection({ id, label, number, part, children }: LegalSectionProps) {
  return (
    <section className="legal-section" id={id} aria-labelledby={`${id}-heading`}>
      {part ? <p className="section-kicker">{part}</p> : null}
      {number ? <p className="section-kicker">Section {String(number).padStart(2, "0")}</p> : null}
      <h2 id={`${id}-heading`}>{label}</h2>
      {children}
    </section>
  )
}
