import { AutoRail } from "@/components/animation/AutoRail"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { ValueShape } from "../components/ValueShape"
import { VALUES, type CompanyValue } from "../data/content"

/** The rail's first card starts 80px in on the 1440 design, and the cards sit 24px apart. */
const RAIL_INSET_PX = 80
const CARD_GAP_PX = 24

/** Our mission and the values behind it, rolling by as a rail of cards. */
export function CompanyValues() {
  const railRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="company-mission" className="overflow-hidden bg-white py-16 md:py-[110px]">
      <SectionIntro
        align="center"
        size="md"
        eyebrow="Our mission"
        title={
          <span id="company-mission">
            To serve human lives: building connections, creating opportunities, empowering people.
          </span>
        }
        className="mx-auto max-w-[900px] px-5"
      />

      <div ref={railRef} className="mt-12 origin-[50%_60%] md:mt-[54px]">
        <AutoRail gap={CARD_GAP_PX} paddingLeft={RAIL_INSET_PX}>
          {VALUES.map((value) => (
            <ValueCard key={value.title} value={value} />
          ))}
        </AutoRail>
      </div>
    </section>
  )
}

function ValueCard({ value }: { value: CompanyValue }) {
  const { title, description, shape, tone } = value

  return (
    // Drawn at its design size from 1440 and scaled down whole on smaller screens
    <article
      className={cn(
        "flex h-[420px] w-[300px] shrink-0 flex-col rounded-[28px] border-2 border-ink px-6 pt-8 pb-6 [zoom:0.84] md:[zoom:0.92] design:[zoom:1]",
        tone
      )}
    >
      <h3 className="text-[30px] leading-[1.1] font-bold tracking-[-0.03em] text-ink">{title}</h3>
      <p className="mt-3 text-body-sm text-ink-soft">{description}</p>
      <div className="grid flex-1 place-items-center pt-4">
        <ValueShape shape={shape} />
      </div>
    </article>
  )
}
