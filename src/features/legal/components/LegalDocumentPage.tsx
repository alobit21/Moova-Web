import { SEO } from "@/components/seo/SEO"
import { ClauseList, LegalSection } from "@/features/legal/components/LegalBlocks"
import { OnThisPage } from "@/features/legal/components/OnThisPage"
import type { Clause } from "@/features/legal/data/termsSections"
import "@/features/legal/styles/terms.css"

export interface LegalDocSection {
  label: string
  clauses: Clause[]
}

interface LegalDocumentPageProps {
  seoTitle: string
  seoDescription: string
  title: string
  intro: string
  updated: string
  sections: LegalDocSection[]
}

/** A numbered legal document in the same design as the Terms page. */
export function LegalDocumentPage({ seoTitle, seoDescription, title, intro, updated, sections }: LegalDocumentPageProps) {
  return (
    <>
      <SEO title={seoTitle} description={seoDescription} />
      <main className="terms-page">
        <section className="terms-hero">
          <div className="terms-hero-inner">
            <h1>{title}</h1>
            <p>{intro}</p>
            <p>Last updated: {updated}</p>
          </div>
        </section>

        <div className="terms-layout">
          <OnThisPage items={sections.map(({ label }, index) => ({ id: `section-${index + 1}`, label }))} />
          <article className="terms-document">
            {sections.map(({ label, clauses }, index) => (
              <LegalSection id={`section-${index + 1}`} key={label} label={label} number={index + 1}>
                <ClauseList clauses={clauses} prefix={`${index + 1}.`} />
              </LegalSection>
            ))}
          </article>
        </div>
      </main>
    </>
  )
}
