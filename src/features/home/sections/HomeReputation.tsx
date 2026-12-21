import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import { PillButton } from "@/components/brand/PillButton"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import moovaLinkPages from "@/assets/images/sellers/moova-link-pages.png"
import { REPUTATION_QUOTES } from "../data/content"

/** Where "Browse Moova Link templates" leads: there is no templates page yet. */
const TEMPLATES_HREF: string | undefined = undefined

/** "Your reputation, proven with every delivery.": the Moova Link and the Verified reviews behind it. */
export function HomeReputation() {
  const visualRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="reputation-title" className="overflow-hidden bg-surface-buyer px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto grid max-w-page items-center gap-12 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        <div ref={visualRef} className="order-last lg:order-none">
          <Reveal>
            <img
              src={moovaLinkPages}
              alt="Mwanga Shop's Moova Link pages with its rating, reviews and moova.ee/mwangashop"
              draggable={false}
              className="mx-auto w-full max-w-[440px] animate-float motion-reduce:animate-none"
              style={{ animationDelay: "1200ms" }}
            />
          </Reveal>
        </div>

        <div>
          <SectionIntro
            eyebrow="Moova Link · Moova Verified"
            title={<span id="reputation-title">Your reputation, proven with every delivery.</span>}
            description="Every completed delivery and Verified Purchase review builds your Moova Link: one shop page you share on Instagram, TikTok and Facebook. The data comes from real delivery records, so buyers believe it."
          />

          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {REPUTATION_QUOTES.map(({ icon: Icon, quote, text }, index) => (
              <Reveal as="li" key={quote} delay={revealDelay(index + 1)}>
                <article className="h-full rounded-[20px] border-2 border-ink bg-white p-6 motion-lift">
                  <span className="grid size-11 place-items-center rounded-[12px] border-2 border-ink text-ink" aria-hidden>
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-[20px] leading-[1.3] font-bold text-ink">{quote}</h3>
                  <p className="mt-3 text-body-sm text-ink-soft">{text}</p>
                </article>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={revealDelay(3)} className="mt-7 flex flex-wrap items-center gap-4">
            <PillButton href={TEMPLATES_HREF} size="md">
              Browse Moova Link templates <LoaderIcon className="size-5" aria-hidden />
            </PillButton>
            <p className="inline-flex h-[30px] items-center gap-2 rounded-full border-2 border-ink bg-feed-lilac px-4 text-body-sm font-semibold text-ink">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              Templates coming soon
            </p>
          </Reveal>
          <Reveal delay={revealDelay(4)} className="mt-4">
            <SmartLink
              href={SITE_LINKS.verified}
              className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-label font-semibold text-brand-primary motion-press-text"
            >
              How verification works <ArrowRight className="size-5" aria-hidden />
            </SmartLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
