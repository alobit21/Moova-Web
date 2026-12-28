import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { SITE_LINKS } from "@/lib/site-links"
import { ContactForm } from "../components/ContactForm"
import { ContactWayCard } from "../components/ContactWayCard"
import { CONTACT_WAYS } from "../data/content"

/** Entrance order, following the design from the top. */
const ORDER = { badge: 0, headline: 1, line: 2, form: 3 } as const

/** "We're here to help.": the message form, beside the ways to reach the team and a shortcut to tracking. */
export function ContactHero() {
  return (
    <section aria-labelledby="contact-title" className="bg-cream px-5 pt-12 pb-20 md:px-10 md:pt-14 md:pb-[110px] xl:px-20">
      <div className="mx-auto max-w-page">
        <Reveal delay={revealDelay(ORDER.badge)}>
          <p className="inline-flex h-8 items-center rounded-full border-2 border-ink bg-surface-merchant-strong px-4 text-label-sm font-semibold text-brand-primary">
            Contact us
          </p>
        </Reveal>
        <Reveal delay={revealDelay(ORDER.headline)} className="mt-5">
          <h1 id="contact-title" className="text-mobile-hero font-bold text-ink md:text-display-h1">
            We're here to help.
          </h1>
        </Reveal>
        <Reveal delay={revealDelay(ORDER.line)}>
          <p className="mt-5 max-w-[780px] text-body text-ink-soft md:text-body-lg">
            Questions about a delivery, your shop, riding with Moova or a partnership? Send us a message and our team
            will reply by email or SMS.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-10">
          <Reveal delay={revealDelay(ORDER.form)}>
            <ContactForm />
          </Reveal>

          <ul className="grid gap-4">
            {CONTACT_WAYS.map((way, index) => (
              <Reveal as="li" key={way.title} delay={revealDelay(index + 1)}>
                <ContactWayCard way={way} />
              </Reveal>
            ))}
            <Reveal as="li" delay={revealDelay(CONTACT_WAYS.length + 1)}>
              <div className="rounded-[24px] border-2 border-ink bg-brand-primary p-6">
                <h2 className="text-label font-bold text-white">Waiting for a parcel?</h2>
                <p className="mt-2 text-body-sm text-white/85">
                  Use the MOV- number from your SMS to follow your rider live. No need to wait for a reply.
                </p>
                <SmartLink
                  href={SITE_LINKS.track}
                  className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-label font-semibold text-brand-primary motion-press"
                >
                  Track a parcel <ArrowRight className="size-4" aria-hidden />
                </SmartLink>
              </div>
            </Reveal>
          </ul>
        </div>
      </div>
    </section>
  )
}
