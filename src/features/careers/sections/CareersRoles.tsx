import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { OPEN_ROLES } from "../data/content"

interface CareersRolesProps {
  id: string
  /** The id of the application form, where every role leads */
  applyId: string
  /** Picks the role in the form before the page scrolls to it */
  onApply: (role: string) => void
}

/** "Find your place on the team.": the open roles, each leading to the form with its role chosen. */
export function CareersRoles({ id, applyId, onApply }: CareersRolesProps) {
  return (
    <section id={id} aria-labelledby="careers-roles" className="bg-cream px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto max-w-page">
        <SectionIntro
          eyebrow="Open roles"
          title={<span id="careers-roles">Find your place on the team.</span>}
          description="All roles are based in Dar es Salaam, with time in the field with sellers and riders."
        />

        <ul className="mt-12 grid gap-4">
          {OPEN_ROLES.map(({ title, team, place, type }, index) => (
            <Reveal as="li" key={title} delay={revealDelay(index)}>
              {/* The whole row leads to the form, as in the reference */}
              <a
                href={`#${applyId}`}
                onClick={() => onApply(title)}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border-2 border-ink bg-white px-6 py-6 shadow-ink-lg motion-lift md:px-8"
              >
                <span>
                  <span className="block text-heading-h4 font-bold text-ink">{title}</span>
                  <span className="mt-1 block text-body-sm text-ink-soft">{[team, place, type].join(" · ")}</span>
                </span>
                <span className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-ink bg-white px-5 text-label font-semibold text-ink">
                  Apply <ArrowRight className="size-4" aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <p className="mt-10 text-body md:text-body-lg text-ink-soft">
            Don't see your role? Send an open application below. We read every one.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
