import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { SELLER_TOOLS } from "../data/content"

/** "Built for the way you already sell.": the tools around the deliveries. */
export function SellersMoreTools() {
  return (
    <section aria-labelledby="seller-tools" className="bg-white px-5 pt-[118px] pb-[120px] md:px-10 xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          align="center"
          className="mx-auto max-w-[768px]"
          eyebrow="More tools"
          title={<span id="seller-tools">Built for the way you already sell.</span>}
          description="Keep your trusted riders and your regulars. Moova organises them."
        />

        <ul className="mt-[68px] grid gap-6 md:grid-cols-3">
          {SELLER_TOOLS.map(({ icon: Icon, title, description, tone, href }, index) => (
            <Reveal as="li" key={title} delay={revealDelay(index)}>
              <article className={cn("h-full rounded-[24px] border-2 border-ink px-8 pt-8 pb-[31px] motion-lift", tone)}>
                <span className="grid size-14 place-items-center rounded-[14px] border-2 border-ink bg-white text-ink">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-heading-h4 font-semibold text-ink">{title}</h3>
                <p className="mt-[15px] text-body text-ink-soft">{description}</p>
                <SmartLink
                  href={href}
                  className="mt-4 inline-flex items-center gap-3 text-label font-semibold text-brand-primary"
                >
                  Learn more <ArrowRight className="size-[18px]" aria-hidden />
                </SmartLink>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
