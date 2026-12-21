import { MessageSquare, Users } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { useTextFill } from "@/hooks/useTextFill"
import { SITE_LINKS } from "@/lib/site-links"

/** "Come and see how we are going to serve the world.": the closing card, with a call to the team. */
export function CompanyCta() {
  const titleRef = useTextFill<HTMLHeadingElement>()

  return (
    <section aria-labelledby="company-cta" className="bg-white px-5 py-16 md:px-10 md:py-[110px] xl:px-20">
      <Reveal>
        <div className="mx-auto max-w-[1280px] rounded-[32px] border-2 border-ink bg-brand-primary px-6 py-14 text-center shadow-ink-lg md:px-10 md:py-[86px]">
          <h2
            id="company-cta"
            ref={titleRef}
            className="text-fill mx-auto max-w-[860px] text-mobile-h2 font-bold text-white md:text-display-h1"
          >
            Come and see how we are going to serve the world.
          </h2>
          <Reveal delay={revealDelay(1)} className="mt-8 flex flex-wrap justify-center gap-4">
            <PillButton href={SITE_LINKS.support} variant="secondary" size="md">
              Partner with us <Users className="size-5" aria-hidden />
            </PillButton>
            <PillButton href={SITE_LINKS.contact} variant="secondary" size="md">
              Contact our team <MessageSquare className="size-5" aria-hidden />
            </PillButton>
          </Reveal>
        </div>
      </Reveal>
    </section>
  )
}
