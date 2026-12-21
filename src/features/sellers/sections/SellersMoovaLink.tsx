import { Check } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import moovaLinkPages from "@/assets/images/sellers/moova-link-pages.png"
import { MOOVA_LINK_POINTS } from "../data/content"

/** Where "Browse Moova Link templates" leads: there is no templates page yet. */
const TEMPLATES_HREF: string | undefined = undefined

/** "Let your deliveries vouch for you.": the Moova Link, with the shop pages it makes. */
export function SellersMoovaLink() {
  const visualRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id="moova-link" aria-labelledby="moova-link-title" className="overflow-hidden bg-brand-primary px-5 pt-[116px] pb-[138px] md:px-10 xl:px-20">
      <div className="mx-auto grid max-w-page items-start gap-12 lg:grid-cols-[minmax(0,732px)_auto] lg:justify-between">
        <div className="lg:pt-[59px]">
          <SectionIntro
            tone="dark"
            eyebrow="Moova Link"
            title={<span id="moova-link-title">Let your deliveries vouch for you.</span>}
            description="Sellers already share one Moova Link in their bio. Buyers see real deliveries, ratings and verified reviews before they pay, so nobody asks for screenshots again."
          />

          <ul className="mt-[19px] space-y-5">
            {MOOVA_LINK_POINTS.map((point, index) => (
              <Reveal as="li" key={point} delay={revealDelay(index + 1)} className="flex items-center gap-4 text-body-lg text-white">
                <Check className="size-5 shrink-0 text-reward" strokeWidth={2.5} aria-hidden />
                {point}
              </Reveal>
            ))}
          </ul>

          <Reveal delay={revealDelay(4)} className="mt-5 flex flex-wrap items-center gap-4">
            <SmartLink
              href={TEMPLATES_HREF}
              className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-[17px] font-semibold text-brand-primary motion-press"
            >
              Browse Moova Link templates <LoaderIcon className="size-6" aria-hidden />
            </SmartLink>
            <p className="inline-flex h-[30px] items-center gap-2 rounded-full border-2 border-ink bg-feed-lilac px-4 text-body-sm font-semibold text-ink">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              New templates coming soon
            </p>
          </Reveal>
        </div>

        {/* Drawn at its design size from 1440; smaller laptops get smaller pages, still on the right */}
        <div ref={visualRef} className="-mr-1 origin-[50%_60%] lg:[zoom:0.72] xl:[zoom:0.86] design:[zoom:1]">
          <Reveal>
            <img
              src={moovaLinkPages}
              alt="Mwanga Shop's Moova Link pages with its rating, reviews and moova.ee/mwangashop"
              draggable={false}
              className="w-[484px] max-w-full animate-float motion-reduce:animate-none"
              style={{ animationDelay: "1200ms" }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
