import { useState } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { MoreTemplatesCard, TemplateCard } from "../../components/TemplateCard"
import { ALL_TEMPLATES, TEMPLATE_CATEGORIES, TEMPLATES } from "../../data/templates"
import { TEMPLATES_COLUMN } from "./layout"

/** "Pick the look. Keep the trust.": the six templates, with a category filter. */
export function TemplatesGallery() {
  const [category, setCategory] = useState(ALL_TEMPLATES)
  const showingAll = category === ALL_TEMPLATES
  const shown = showingAll ? TEMPLATES : TEMPLATES.filter((template) => template.category === category)

  return (
    <section aria-labelledby="templates-gallery" className="bg-white py-20 md:py-[110px]">
      <div className={TEMPLATES_COLUMN}>
        <SectionIntro
          eyebrow="6 templates · More on the way"
          title={<span id="templates-gallery">Pick the look. Keep the trust.</span>}
          description="Every template is the same Moova Link your buyers already trust. Only the colours and banner change, so your shop feels like you."
          className="max-w-[760px]"
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
          <Reveal>
            <h3 id="templates-browse" className="text-[18px] font-bold text-ink">
              Browse by
            </h3>
            <div role="group" aria-labelledby="templates-browse" className="mt-3 flex flex-wrap gap-2.5 lg:flex-col lg:items-start">
              {[ALL_TEMPLATES, ...TEMPLATE_CATEGORIES].map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={category === option}
                  onClick={() => setCategory(option)}
                  className={cn(
                    "h-10 rounded-full border-2 px-5 text-body motion-press-text",
                    category === option ? "border-ink bg-ink font-semibold text-white" : "border-line bg-white text-ink"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Drawn afresh for each choice, so the cards rise in again */}
          <ul key={category} className="grid grid-cols-1 gap-6 min-[440px]:grid-cols-2 md:grid-cols-3">
            {shown.map((template, index) => (
              <Reveal as="li" key={template.place} delay={revealDelay(index % 3)}>
                <TemplateCard template={template} />
              </Reveal>
            ))}
            {!showingAll && (
              <Reveal as="li" delay={revealDelay(1)}>
                <MoreTemplatesCard category={category} />
              </Reveal>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
