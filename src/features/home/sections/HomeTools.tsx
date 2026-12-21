import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { SELLER_TOOLS } from "../data/content"

/** Where the tools are told in full. */
const SELLERS_HREF = "/sellers"

/** "Everything a social seller needs, in one app.": the nine tools of Moova Merchant. */
export function HomeTools() {
  return (
    <section aria-labelledby="tools-title" className="bg-white px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          align="center"
          eyebrow="All the tools"
          title={<span id="tools-title">Everything a social seller needs, in one app.</span>}
          description="Delivery is where it starts. Customers, sales and reputation are where you grow."
          className="mx-auto max-w-[760px]"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SELLER_TOOLS.map(({ icon: Icon, title, text, tone }, index) => (
            <Reveal as="li" key={title} delay={revealDelay(index % 3)}>
              <article className={cn("flex h-full flex-col rounded-[20px] border-2 border-ink p-6 motion-lift", tone)}>
                <span className="grid size-11 place-items-center rounded-[12px] border-2 border-ink bg-white text-ink" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-[20px] leading-7 font-bold text-ink">{title}</h3>
                <p className="mt-2 flex-1 text-body-sm text-ink-soft">{text}</p>
                <SmartLink
                  href={SELLERS_HREF}
                  className="mt-4 inline-flex items-center gap-2 self-start text-body-sm font-semibold text-brand-primary motion-press-text"
                >
                  Learn more <ArrowRight className="size-4" aria-hidden />
                </SmartLink>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center">
          <PillButton href={SELLERS_HREF} variant="secondary" size="md">
            Explore all features <ArrowRight className="size-5" aria-hidden />
          </PillButton>
        </Reveal>
      </div>
    </section>
  )
}
