import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { HELP_CARDS } from "../data/content"

/** "Find your answer faster.": the FAQs for sellers and riders, and tracking for buyers. */
export function ContactQuickHelp() {
  return (
    <section aria-labelledby="contact-help" className="bg-white px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          eyebrow="Quick help"
          title={<span id="contact-help">Find your answer faster.</span>}
          description="Most questions are already answered for sellers, riders and buyers."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
          {HELP_CARDS.map(({ icon: Icon, title, text, link, tone }, index) => (
            <Reveal as="li" key={title} delay={revealDelay(index)}>
              {/* The whole card leads to its answers, as in the reference */}
              <SmartLink href={link.href} className={cn("flex h-full flex-col rounded-[24px] border-2 border-ink p-6 motion-lift md:p-8", tone)}>
                <span className="grid size-12 place-items-center rounded-[12px] border-2 border-ink bg-white text-ink" aria-hidden>
                  <Icon className="size-5" />
                </span>
                <span className="mt-5 text-heading-h4 font-bold text-ink">{title}</span>
                <span className="mt-3 flex-1 text-body-sm text-ink-soft">{text}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-body-sm font-semibold text-brand-primary">
                  {link.label} <ArrowRight className="size-4" aria-hidden />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
