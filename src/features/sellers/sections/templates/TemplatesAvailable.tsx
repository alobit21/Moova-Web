import { Link2 } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { LIVE_PAGES_STACK } from "../../data/templates"
import { TEMPLATES_COLUMN } from "./layout"

/** Each page behind sits this much right of and above the one in front (the design's fan of pages). */
const STACK_STEP = { x: 52, y: 40 }
/** The pages' size: the template previews are drawn at 280 x 420. */
const PAGE = { width: 280, height: 420 }

/** "Your Moova Link already works. Styles are next.": the app, beside the live pages fanned out. */
export function TemplatesAvailable() {
  const stackRef = useScrollZoom<HTMLDivElement>()
  const steps = LIVE_PAGES_STACK.length - 1

  return (
    <section aria-labelledby="templates-available" className="overflow-hidden bg-brand-primary py-20 md:py-[110px]">
      <div className={`${TEMPLATES_COLUMN} grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10`}>
        <div className="max-w-[560px]">
          <SectionIntro
            tone="dark"
            eyebrow="Available today"
            title={<span id="templates-available">Your Moova Link already works. Styles are next.</span>}
            description="Download Moova Merchant, deliver your first order and your verified shop page is live. When templates launch, you pick a look in one tap."
          />
          <Reveal delay={revealDelay(1)} className="mt-8 flex flex-wrap gap-4">
            <StoreBadge store="googlePlay" href={SITE_LINKS.googlePlay} tone="light" />
            <StoreBadge store="appStore" href={SITE_LINKS.appStore} tone="light" />
          </Reveal>
        </div>

        {/* The fan is drawn at its design size and scaled down whole on phones; it floats and zooms in (as in the reference) */}
        <div ref={stackRef} className="mx-auto origin-[50%_60%] [zoom:0.72] min-[440px]:[zoom:0.86] sm:[zoom:1]">
          <Reveal>
            <div
              className="relative animate-float motion-reduce:animate-none"
              style={{ width: PAGE.width + steps * STACK_STEP.x, height: PAGE.height + steps * STACK_STEP.y, animationDelay: "1200ms" }}
            >
              {LIVE_PAGES_STACK.map((preview, index) => {
                const back = steps - index
                return (
                  <div
                    key={preview}
                    className="absolute overflow-hidden rounded-[22px] border-2 border-ink bg-white shadow-ink"
                    style={{ left: back * STACK_STEP.x, top: (steps - back) * STACK_STEP.y, width: PAGE.width }}
                    aria-hidden={back > 0 || undefined}
                  >
                    <img
                      src={preview}
                      alt={back === 0 ? "Mwanga Shop's live Moova Link page with its rating and reviews" : ""}
                      draggable={false}
                      className="block w-full"
                    />
                  </div>
                )
              })}

              <span className="absolute top-[3px] right-[10px] inline-flex h-9 items-center gap-2 rounded-full bg-trust px-4 text-label font-semibold text-white">
                <span className="size-2 rounded-full bg-white" aria-hidden />
                Live shop pages
              </span>
              <span className="absolute top-[372px] -left-10 inline-flex h-12 items-center gap-2.5 rounded-full border-2 border-ink bg-white px-5 text-[17px] text-ink shadow-ink">
                <Link2 className="size-5" aria-hidden />
                <span>
                  moova.ee/<span className="font-bold">mwangashop</span>
                </span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
