import { ArrowRight, Box, Check, MapPin, type LucideIcon } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { QUOTE_EXAMPLE, QUOTE_POINTS } from "../data/content"

/** Target of the hero's "Get a quote". */
export const QUOTE_ID = "quote"

/** "How much is your next delivery?": an example quote, from pickup and drop-off to the fee. */
export function HomeQuote() {
  const cardRef = useScrollZoom<HTMLDivElement>()

  return (
    <section id={QUOTE_ID} aria-labelledby="quote-title" className="bg-surface-merchant-strong px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto grid max-w-page items-center gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-20">
        <div>
          <SectionIntro
            eyebrow="Try it now"
            title={<span id="quote-title">How much is your next delivery?</span>}
            description="Type a pickup and drop-off. See the fee and time instantly, then send it free with your welcome code."
          />
          <ul className="mt-6 space-y-3.5">
            {QUOTE_POINTS.map((point, index) => (
              <Reveal as="li" key={point} delay={revealDelay(index + 1)} className="flex items-center gap-3 text-body text-ink md:text-[17px]">
                <Check className="size-5 shrink-0 text-brand-primary" strokeWidth={2.5} aria-hidden />
                {point}
              </Reveal>
            ))}
          </ul>
        </div>

        <div ref={cardRef}>
          <Reveal>
            <article className="rounded-[24px] border-2 border-ink bg-white p-6 shadow-ink-lg animate-float motion-reduce:animate-none sm:p-7" style={{ animationDelay: "1200ms" }}>
              <p className="text-eyebrow font-bold text-brand-primary uppercase">Get a delivery quote</p>
              <QuoteField icon={Box} label="Pickup" value={QUOTE_EXAMPLE.pickup} className="mt-4" />
              <QuoteField icon={MapPin} label="Drop-off" value={QUOTE_EXAMPLE.dropOff} className="mt-3" />

              <div className="mt-3 flex items-center justify-between gap-3 rounded-[14px] bg-surface-merchant px-4 py-4">
                <div>
                  <p className="text-body-sm text-ink-soft">Estimated fee · {QUOTE_EXAMPLE.time}</p>
                  <p className="mt-1 text-[28px] leading-none font-bold tracking-[-0.02em] text-ink">{QUOTE_EXAMPLE.fee}</p>
                </div>
                <span className="rounded-full border-2 border-ink bg-reward px-3 py-1 text-label-sm font-semibold whitespace-nowrap text-ink">
                  1st delivery FREE
                </span>
              </div>

              <PillButton href={SITE_LINKS.getQuote} className="mt-4 w-full">
                Send this delivery free <ArrowRight className="size-5" aria-hidden />
              </PillButton>
              <p className="mt-3 text-body-sm text-ink-muted">Use code WELCOME1 · No card needed</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

interface QuoteFieldProps {
  icon: LucideIcon
  label: string
  value: string
  className?: string
}

/** A filled-in field of the example quote. */
function QuoteField({ icon: Icon, label, value, className }: QuoteFieldProps) {
  return (
    <div className={cn("flex items-center gap-3 rounded-[14px] border border-line bg-surface-muted px-4 py-3", className)}>
      <Icon className="size-5 shrink-0 text-ink" aria-hidden />
      <div>
        <p className="text-label-sm font-medium text-ink-muted">{label}</p>
        <p className="text-body font-bold text-ink">{value}</p>
      </div>
    </div>
  )
}
