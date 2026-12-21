import { ArrowRight, Check, Link2, MessageSquare, Trophy } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { FREE_FEATURES, PREMIUM_FEATURES } from "../data/content"

/** "Start free. Grow into premium when you are ready.": what is free, what is coming, and the welcome gift. */
export function HomePricing() {
  return (
    <section aria-labelledby="pricing-title" className="bg-cream px-5 py-24 md:px-10 md:py-[110px] xl:px-20">
      <Reveal className="mx-auto max-w-page">
        <div className="grid gap-10 rounded-[32px] border-2 border-ink bg-white px-6 py-10 shadow-ink-lg sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14 lg:px-14 lg:py-14">
          <div>
            <SectionIntro
              eyebrow="Free to start"
              title={<span id="pricing-title">Start free. Grow into premium when you are ready.</span>}
              description="Everything you need to deliver with confidence is free. Premium tools for growing shops are coming soon."
            />
            <div className="mt-7 grid gap-8 sm:grid-cols-2">
              <FeatureList label="Free forever" features={FREE_FEATURES} tone="free" />
              <FeatureList label="Premium · coming soon" features={PREMIUM_FEATURES} tone="premium" />
            </div>
          </div>

          <div className="flex flex-col items-center gap-5 lg:pt-4">
            <Reveal delay={revealDelay(1)} className="w-full">
              <article className="flex items-center gap-4 rounded-[20px] border-2 border-ink bg-surface-rider p-5 shadow-ink">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-ink bg-reward text-ink" aria-hidden>
                  <Trophy className="size-6" />
                </span>
                <div>
                  <p className="text-eyebrow font-bold text-ink uppercase">Your welcome gift</p>
                  <p className="mt-1 text-[20px] leading-[1.3] font-semibold text-ink">First delivery FREE + Newcomer Badge</p>
                  <p className="mt-2 inline-flex items-center gap-2 rounded-[8px] border-2 border-ink bg-white px-3 py-0.5 text-body font-semibold text-ink">
                    WELCOME1 <Link2 className="size-4" aria-hidden />
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal delay={revealDelay(2)}>
              <PillButton href={SITE_LINKS.startFree}>
                Create free account <ArrowRight className="size-5" aria-hidden />
              </PillButton>
            </Reveal>
            <Reveal delay={revealDelay(3)}>
              <SmartLink
                href={SITE_LINKS.contact}
                className="inline-flex items-center gap-2 text-label font-semibold text-brand-primary motion-press-text"
              >
                Prefer to talk? Contact our team <MessageSquare className="size-5" aria-hidden />
              </SmartLink>
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

interface FeatureListProps {
  label: string
  features: string[]
  tone: "free" | "premium"
}

/** A plan's tag and what it includes: ticked in green for free, grey for what is coming. */
function FeatureList({ label, features, tone }: FeatureListProps) {
  const free = tone === "free"

  return (
    <div>
      <p
        className={cn(
          "inline-flex items-center gap-2 rounded-full border-2 border-ink px-4 py-1 text-label-sm font-semibold text-ink",
          free ? "bg-surface-buyer" : "bg-reward"
        )}
      >
        {free && <span className="size-2 rounded-full bg-trust" aria-hidden />}
        {label}
      </p>
      <ul className="mt-4 space-y-3">
        {features.map((feature) => (
          <li key={feature} className={cn("flex items-center gap-3 text-body", free ? "text-ink" : "text-ink-soft")}>
            <Check className={cn("size-4 shrink-0", free ? "text-trust-strong" : "text-ink-muted")} strokeWidth={2.5} aria-hidden />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
