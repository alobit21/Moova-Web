import { Box, Play } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { SMART_SALES_POINTS, SMART_SALES_SCREENS, STORY_SECTIONS, TULIZA_VIDEO, type StoryVideo } from "../data/content"

/** The three phones with their notes, as wide as they are drawn; narrower screens shrink them as a whole. */
const PHONES_WIDTH = 1140
/** Below md the phones stand one under the other instead. */
const PHONES_FROM_PX = 688

/** "She knew what she sold. But did she know her customers?": Tuliza's story with Smart Sales. */
export function StoriesSmartSales({ onPlay }: { onPlay: (video: StoryVideo) => void }) {
  const [phonesRef, fit] = useFitScale<HTMLDivElement>(PHONES_WIDTH, PHONES_FROM_PX)
  const zoomRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id={STORY_SECTIONS.smartSales} aria-labelledby="smart-sales-title" className="overflow-hidden bg-brand-primary px-5 pt-20 md:px-10 md:pt-[108px] xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">
          <SectionIntro
            size="lg"
            tone="blue"
            eyebrow="Customer growth · Moova Smart Sales"
            title={<span id="smart-sales-title">She knew what she sold. But did she know her customers?</span>}
            className="max-w-[740px]"
            titleClassName="design:text-display-h1"
          />
          <Reveal delay={revealDelay(1)}>
            <p className="text-body text-surface-merchant-strong md:text-body-lg">
              Tuliza sells cosmetics and skincare. She wanted to know who her loyal customers were, who had stopped coming
              back, and what each person needed. Smart Sales turns one-time buyers into ongoing customer care.
            </p>
            <button
              type="button"
              onClick={() => onPlay(TULIZA_VIDEO)}
              className="mt-6 inline-flex h-14 cursor-pointer items-center gap-3 rounded-full bg-white px-8 text-label font-semibold text-brand-primary motion-press"
            >
              Watch her story <Play className="size-[18px]" aria-hidden />
            </button>
          </Reveal>
        </div>

        <Reveal className="mt-10 md:mt-12">
          <ol className="flex flex-wrap gap-3">
            {SMART_SALES_POINTS.map(({ label, dot }, index) => (
              <li key={label} className="flex h-11 items-center gap-2.5 rounded-[14px] bg-ink px-4 text-body-sm font-semibold whitespace-nowrap text-white">
                <span className={cn("size-3 rounded-full", dot)} aria-hidden />
                <span className="font-medium text-white/65">0{index + 1}</span>
                {label}
              </li>
            ))}
          </ol>
        </Reveal>

        <div ref={phonesRef} className="mt-14 md:mt-[72px]">
          <div ref={zoomRef} className="origin-[50%_60%]">
            <Reveal>
              {/* The section's edge cuts the phones off, as in the design */}
              <ul
                style={{ zoom: fit }}
                className="mx-auto grid animate-float gap-14 [animation-delay:1200ms] motion-reduce:animate-none md:h-[550px] md:w-[1140px] md:grid-cols-3 md:gap-0"
              >
                {SMART_SALES_SCREENS.map((item) => (
                  <li key={item.title} className={cn("relative mx-auto w-full max-w-[362px] max-md:h-[430px] max-md:overflow-hidden", item.place)}>
                    <PhoneFrame src={item.screen} alt={item.screenAlt} className="mx-auto" />
                    <article
                      style={{ top: item.noteTop }}
                      className={cn("absolute inset-x-2 flex gap-3 rounded-2xl bg-white p-4 shadow-float md:inset-x-0", item.noteTilt)}
                    >
                      <span className={cn("grid size-10 shrink-0 place-items-center rounded-[10px] text-ink", item.iconTone)}>
                        <Box className="size-5" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between gap-3">
                          <h3 className="text-label font-bold text-ink">{item.title}</h3>
                          <p className="shrink-0 text-body-sm text-ink-muted">{item.tag}</p>
                        </div>
                        <p className="mt-1 text-body-sm text-ink-soft">{item.text}</p>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
