import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PillButton } from "@/components/brand/PillButton"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SITE_LINKS } from "@/lib/site-links"
import { FOUNDERS } from "../data/content"

/** "Small team. Big ambition.": the founders, and the invitation to join them. */
export function CompanyTeam() {
  return (
    <section aria-labelledby="company-team" className="bg-white px-5 py-16 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[52px]">
        <div>
          <SectionIntro
            size="md"
            eyebrow="The team"
            title={<span id="company-team">Small team. Big ambition.</span>}
            description="We are building from Dar es Salaam for small businesses and riders across Africa."
            titleClassName="max-w-[420px]"
          />

          <Reveal delay={revealDelay(1)}>
            <div className="mt-8 rounded-[24px] border-2 border-ink bg-surface-rider px-6 pt-8 pb-8 md:px-[30px]">
              <h3 className="text-heading-h3 font-bold tracking-[-0.03em] text-ink">Join us.</h3>
              <p className="mt-4 max-w-[520px] text-body text-ink-soft">
                Engineers, operators and community builders who care about African commerce: we would love to hear
                from you.
              </p>
              <PillButton href={SITE_LINKS.careers} size="md" className="mt-6">
                See open roles <ArrowRight className="size-5" aria-hidden />
              </PillButton>
            </div>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-[52px]">
          {FOUNDERS.map(({ name, role, photo }, index) => (
            <Reveal as="li" key={name} delay={revealDelay(index + 1)}>
              <img
                src={photo}
                alt={`${name}, ${role}`}
                className="aspect-[300/340] w-full rounded-[24px] border-2 border-ink object-cover"
              />
              <p className="mt-4 text-heading-h4 font-semibold text-ink">{name}</p>
              <p className="mt-0.5 text-eyebrow font-bold text-brand-primary uppercase">{role}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
