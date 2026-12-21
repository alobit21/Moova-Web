import { ArrowRight, MapPin } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { PillButton } from "@/components/brand/PillButton"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { BUYER_SCREEN, BUYER_UPDATES } from "../data/content"

/** The tracking screen is drawn 250px wide on the green panel. */
const SCREEN_WIDTH = 250

/** Customers' "Invite a shop you love" card. */
const INVITE_HREF = "/customers#invite"

/** "Shop with confidence. Receive with peace of mind.": what the buyer sees, with no app to download. */
export function HomeBuyers() {
  const phoneRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="buyers-title" className="overflow-hidden bg-surface-buyer px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto grid max-w-page items-center gap-12 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-16">
        <div ref={phoneRef} className="order-last lg:order-none">
          <Reveal>
            <div className="grid h-[460px] place-items-center overflow-hidden rounded-[28px] border-2 border-ink bg-trust pt-10 sm:h-[520px]">
              <PhoneFrame
                src={BUYER_SCREEN}
                alt="The buyer's tracking screen: almost there, with the rider and the route"
                width={SCREEN_WIDTH}
                className="animate-float self-start motion-reduce:animate-none"
                style={{ animationDelay: "1200ms" }}
              />
            </div>
          </Reveal>
        </div>

        <div>
          <SectionIntro
            eyebrow="For buyers"
            title={<span id="buyers-title">Shop with confidence. Receive with peace of mind.</span>}
            description="When your favourite shop uses Moova, you get every update by SMS, plus the rider's name, plate and live location. No app to download."
          />

          <ul className="mt-7 flex flex-col gap-3">
            {BUYER_UPDATES.map(({ icon: Icon, tone, title, text }, index) => (
              <Reveal as="li" key={title} delay={revealDelay(index + 1)}>
                <article className="flex gap-4 rounded-[16px] border border-line bg-white px-4 py-3.5 shadow-float sm:px-5">
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-[10px]", tone)} aria-hidden>
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <header className="flex items-baseline justify-between gap-3">
                      <h3 className="text-body font-bold text-ink">{title}</h3>
                      <span className="text-label-sm text-ink-muted">just now</span>
                    </header>
                    <p className="mt-0.5 text-body-sm text-ink-soft">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={revealDelay(4)} className="mt-7 flex flex-wrap items-center gap-3">
            <PillButton href={SITE_LINKS.track} size="md">
              Track an order <MapPin className="size-5" aria-hidden />
            </PillButton>
            <SmartLink
              href={INVITE_HREF}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-label font-semibold text-brand-primary motion-press-text"
            >
              Invite a shop you love <ArrowRight className="size-5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
