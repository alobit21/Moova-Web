import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { LoaderIcon } from "@/components/brand/LoaderIcon"
import { SmartLink } from "@/components/brand/SmartLink"
import { SITE_LINKS } from "@/lib/site-links"

export function AnnouncementBar() {
  return (
    <div className="bg-reward px-5 py-3 text-ink">
      <p className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-body-sm font-bold sm:text-[15px] sm:leading-[21px]">
        <Reveal as="span" variant="hero" delay={revealDelay(0)}>
          <LoaderIcon className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
        </Reveal>
        <Reveal as="span" variant="hero" delay={revealDelay(1)}>
          Beta offer: your first delivery is free with code WELCOME1. Limited spots this month.
        </Reveal>
        <Reveal as="span" variant="hero" delay={revealDelay(2)}>
          <SmartLink
            href={SITE_LINKS.claimOffer}
            className="inline-flex items-center gap-1 text-brand-primary underline underline-offset-4 motion-press-text hover:text-action"
          >
            Claim it <ArrowRight className="size-4" aria-hidden />
          </SmartLink>
        </Reveal>
      </p>
    </div>
  )
}
