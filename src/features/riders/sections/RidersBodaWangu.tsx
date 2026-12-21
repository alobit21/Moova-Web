import { Fragment } from "react"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { BODA_PERKS, BODA_STEPS } from "../data/content"

/** The invite screens are drawn 218px wide in the cards. */
const SCREEN_WIDTH = 218

/** "Your shop already trusts you. Now it's official.": Boda Wangu in three steps, shop to rider. */
export function RidersBodaWangu() {
  return (
    <section id="boda-wangu" aria-labelledby="rider-boda" className="bg-surface-merchant px-5 pt-[118px] pb-[120px] md:px-10 xl:px-20">
      <SectionIntro
        align="center"
        className="mx-auto max-w-[760px]"
        titleClassName="md:leading-[1.08]"
        eyebrow="Boda Wangu · Already deliver for a shop?"
        title={
          <span id="rider-boda">
            Your shop already trusts you. <br className="max-md:hidden" />
            Now it's official.
          </span>
        }
        description="Many riders already deliver for shops they know. When that shop joins Moova, it takes three taps to bring you along, and you get their orders first."
      />

      <ol className="mx-auto mt-14 grid max-w-[1280px] items-center gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-5">
        {BODA_STEPS.map((step, index) => (
          <Fragment key={step.title}>
            {index > 0 && (
              <li aria-hidden className="mx-auto">
                <ArrowRight className="size-6 rotate-90 text-ink lg:rotate-0" />
              </li>
            )}
            <Reveal as="li" delay={revealDelay(index)} className="h-full">
              <article className="flex h-full flex-col items-center overflow-hidden rounded-[28px] border-2 border-ink bg-white px-5 pt-[32px] text-center shadow-ink">
                <p className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-label font-bold text-reward">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("rounded-full border-2 border-ink px-3 py-1 text-[15px] leading-5 font-semibold text-ink", step.whoTone)}>
                    {step.who}
                  </span>
                </p>
                <h3 className="mt-[17px] text-heading-h3 font-bold tracking-[-0.015em] text-ink">{step.title}</h3>
                <p className="mt-4 max-w-[300px] text-body text-ink-soft">{step.description}</p>
                <PhoneFrame src={step.screen} alt={step.screenAlt} width={SCREEN_WIDTH} className="mt-4 mb-8" />
              </article>
            </Reveal>
          </Fragment>
        ))}
      </ol>

      <ul className="mt-[60px] flex flex-wrap justify-center gap-3">
        {BODA_PERKS.map((perk, index) => (
          <Reveal as="li" key={perk} delay={revealDelay(index)}>
            <span className="inline-flex h-8 items-center gap-2.5 rounded-full border-2 border-ink px-4 text-label-sm font-semibold text-ink">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              {perk}
            </span>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mx-auto mt-[57px] flex max-w-[1280px] flex-wrap items-center justify-center gap-x-[18px] gap-y-4">
        <p className="text-body text-ink-soft">
          Got the SMS? Tap the link inside it. No SMS yet? Ask your shop to add you, or download Moova Driver:
        </p>
        <div className="flex flex-wrap gap-[18px]">
          <StoreBadge store="googlePlay" href={SITE_LINKS.driverGooglePlay} size="lg" palette="brand" />
          <StoreBadge store="appStore" href={SITE_LINKS.driverAppStore} size="lg" palette="brand" />
        </div>
      </Reveal>
    </section>
  )
}
