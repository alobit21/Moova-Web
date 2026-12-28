import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SITE_LINKS } from "@/lib/site-links"
import { TEMPLATES_COLUMN } from "./layout"

/** "A Moova Link template for every kind of shop.": the Trusted Templates page opens with what is coming. */
export function TemplatesHero() {
  return (
    <section aria-labelledby="templates-title" className="bg-cream pt-[136px] pb-20 md:pt-[180px] md:pb-[72px]">
      <div className={`${TEMPLATES_COLUMN} flex flex-col items-center text-center`}>
        <Reveal>
          <p className="inline-flex h-8 items-center gap-2 rounded-full border-2 border-ink bg-energy px-4 text-label-sm font-semibold text-white">
            <span className="size-2 rounded-full bg-white" aria-hidden />
            Coming soon · Moova Link templates
          </p>
        </Reveal>
        <Reveal delay={revealDelay(1)} className="mt-6">
          <h1 id="templates-title" className="max-w-[860px] text-mobile-hero font-bold text-ink md:text-display-h1">
            A Moova Link template for every kind of shop.
          </h1>
        </Reveal>
        <Reveal delay={revealDelay(2)}>
          <p className="mt-6 max-w-[820px] text-body text-ink-soft md:text-body-lg">
            Your Moova Link is the page buyers open from your Instagram, TikTok and Facebook bio. Soon you can pick a
            look that fits your shop. Your real delivery record, verified reviews and the Chat button come built in, in
            every template.
          </p>
        </Reveal>
        <Reveal delay={revealDelay(3)} className="mt-8 flex flex-wrap justify-center gap-4">
          <PillButton href={SITE_LINKS.notifyTemplates}>Notify me at launch</PillButton>
          <PillButton href={SITE_LINKS.getApp} variant="secondary">
            Get Moova Merchant
          </PillButton>
        </Reveal>
      </div>
    </section>
  )
}
