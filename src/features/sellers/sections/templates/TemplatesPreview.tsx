import { AutoRail } from "@/components/animation/AutoRail"
import { Reveal } from "@/components/animation/Reveal"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { TEMPLATE_PAGES } from "../../data/templates"
import { TEMPLATES_COLUMN, TEMPLATES_COLUMN_INSET } from "./layout"

/** Space between the pages. */
const PAGE_GAP_PX = 32

/** "See the whole page, top to bottom.": each template's full page, rolling by on its own (as in the reference). */
export function TemplatesPreview() {
  return (
    <section aria-labelledby="templates-preview" className="overflow-hidden bg-ink py-20 md:py-[110px]">
      <div className={TEMPLATES_COLUMN}>
        <SectionIntro
          tone="dark"
          eyebrow="Full page preview"
          title={<span id="templates-preview">See the whole page, top to bottom.</span>}
          description="Same sections in every template: your banner and shop card, delivery stats, verified reviews, most trusted products, shop links and the Moova verification note."
          className="max-w-[780px]"
          titleClassName="max-w-[680px]"
        />
      </div>

      <Reveal className="mt-12">
        <AutoRail gap={PAGE_GAP_PX} paddingLeft={TEMPLATES_COLUMN_INSET}>
          {TEMPLATE_PAGES.map(({ place, category, page, shop }) => (
            <figure key={place} className="w-[170px] shrink-0 md:w-[200px]">
              <figcaption className="whitespace-nowrap text-sm font-semibold text-white md:text-base">
                {place} · {category}
              </figcaption>
              <img
                src={page}
                alt={`${shop}'s whole page in the ${place} template`}
                draggable={false}
                className="mt-3 w-full rounded-[16px]"
              />
            </figure>
          ))}
        </AutoRail>
      </Reveal>
    </section>
  )
}
