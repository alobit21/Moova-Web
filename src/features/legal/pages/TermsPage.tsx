import type { ReactNode } from "react"
import { SEO } from "@/components/seo/SEO"
import { OnThisPage } from "@/features/legal/components/OnThisPage"
import {
  contentsItems,
  definitions,
  introductionClauses,
  termsSections,
  type Clause,
} from "@/features/legal/data/termsSections"
import { acceptanceClause, termsClauses } from "@/features/legal/data/termsClauses"
import "@/features/legal/styles/terms.css"

const sectionOneClauses: Clause[] = [
  "Words importing the singular shall include the plural and vice versa.",
  "References to a person include an individual, company, corporation, partnership, association, institution, government authority or other legal entity.",
  "References to legislation include amendments, modifications, consolidations, re-enactments and subsidiary legislation made under such legislation.",
]

const aboutMoovaClauses: Clause[] = [
  "MOOVA is an AI-powered last-mile delivery and customer trust platform developed by SmartCava Company Limited, a registered technology company in Tanzania.",
  "Moova helps online businesses manage deliveries, improve customer experience, and build trust with buyers through transparent delivery operations, real-time tracking, and merchant credibility tools.",
]

interface ClauseListProps {
  clauses: Clause[]
  prefix: string
  startAt?: number
}

function ClauseList({ clauses, prefix, startAt = 1 }: ClauseListProps) {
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

function LegalSection({ id, label, number, part, children }: LegalSectionProps) {
  return (
    <section className="legal-section" id={id} aria-labelledby={`${id}-heading`}>
      {part ? <p className="section-kicker">{part}</p> : null}
      {number ? <p className="section-kicker">Section {String(number).padStart(2, "0")}</p> : null}
      <h2 id={`${id}-heading`}>{label}</h2>
      {children}
    </section>
  )
}

/** Moova's Terms and Conditions, with a table of contents that follows the reader. */
export function TermsPage() {
  const remainingSections = termsSections.filter(({ number }) => number > 2)

  return (
    <>
      <SEO
        title="Moova | Terms and Conditions"
        description="Read the Moova Terms and Conditions before accessing or using Moova's website, platform, or services."
      />
      <main className="terms-page">
        <section className="terms-hero">
          <div className="terms-hero-inner">
            <h1>Moova Terms and Conditions</h1>
            <p>
              Please read these Terms and Conditions carefully before accessing or using MOOVA’s website, platform, or
              services.
            </p>
          </div>
        </section>

        <div className="terms-layout">
          <OnThisPage items={contentsItems} />
          <article className="terms-document">
            <LegalSection id="section-1" label="Definitions and interpretation" number={1}>
              <p className="clause-intro">
                <strong>1.1</strong>
                <span>For the purposes of these T&Cs, unless the context requires otherwise:</span>
              </p>
              <dl className="definition-table">
                {definitions.map(([term, definition]) => (
                  <div className="definition-row" key={term}>
                    <dt>{term}</dt>
                    <dd>{definition}</dd>
                  </div>
                ))}
              </dl>
              <ClauseList clauses={sectionOneClauses} prefix="1." startAt={2} />
            </LegalSection>

            <LegalSection id="introduction" label="Introduction" part="Part A">
              <ClauseList clauses={introductionClauses} prefix="A" />
            </LegalSection>

            <LegalSection id="section-2" label="About Moova" number={2}>
              <ClauseList clauses={aboutMoovaClauses} prefix="2." />
            </LegalSection>

            {remainingSections.map(({ id, label, number }) => (
              <LegalSection id={id} key={id} label={label} number={number}>
                <ClauseList clauses={termsClauses[number] ?? []} prefix={`${number}.`} />
              </LegalSection>
            ))}

            <LegalSection id="acceptance" label="Acceptance">
              <p className="legal-closing-copy">{acceptanceClause}</p>
            </LegalSection>
          </article>
        </div>
      </main>
    </>
  )
}
