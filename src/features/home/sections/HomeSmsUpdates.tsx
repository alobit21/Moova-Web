import { ArrowRight } from "lucide-react"
import { AutoRail } from "@/components/animation/AutoRail"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SmsCard } from "@/components/brand/SmsCard"
import { EXAMPLE_NUMBER, SMS_MESSAGES } from "@/components/brand/sms-messages"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SITE_LINKS } from "@/lib/site-links"
import { HOME_MARQUEE_MS, SMS_PERKS } from "../data/content"

/** The buyer's SMS updates, in the order they arrive. */
const UPDATES = [SMS_MESSAGES.created, SMS_MESSAGES.assigned, SMS_MESSAGES.pickedUp, SMS_MESSAGES.onTheWay, SMS_MESSAGES.delivered]

/** "Every delivery speaks for your business.": the SMS updates scroll by on their own (the reference's marquee). */
export function HomeSmsUpdates() {
  return (
    <section aria-labelledby="sms-title" className="overflow-hidden bg-surface-merchant py-24 md:py-[120px]">
      <div className="mx-auto max-w-page px-5 md:px-10 xl:px-20">
        <SectionIntro
          align="center"
          eyebrow="Automatic SMS updates"
          title={<span id="sms-title">Every delivery speaks for your business.</span>}
          description='From the moment you create an order to the moment it lands, Moova texts your buyer. You never answer "where is my order?" again.'
          className="mx-auto max-w-[760px]"
        />
      </div>

      <Reveal className="mt-12">
        <AutoRail gap={20} loopMs={HOME_MARQUEE_MS} className="py-4">
          {UPDATES.map((message) => (
            <SmsCard key={message.title} message={message} code={EXAMPLE_NUMBER} className="w-[260px] shrink-0 sm:w-[280px]" />
          ))}
        </AutoRail>
      </Reveal>

      <div className="mx-auto mt-10 flex max-w-page flex-col items-center gap-10 px-5">
        <ul className="flex flex-wrap justify-center gap-3">
          {SMS_PERKS.map((perk, index) => (
            <Reveal as="li" key={perk} delay={revealDelay(index)}>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-label-sm font-semibold text-ink">
                <span className="size-2 rounded-full bg-trust" aria-hidden />
                {perk}
              </span>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={revealDelay(SMS_PERKS.length)}>
          <PillButton href={SITE_LINKS.startFree}>
            Start sending updates free <ArrowRight className="size-5" aria-hidden />
          </PillButton>
        </Reveal>
      </div>
    </section>
  )
}
