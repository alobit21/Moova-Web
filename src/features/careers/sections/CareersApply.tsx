import { Check } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { ApplyForm } from "../components/ApplyForm"
import { APPLY_CHECKLIST, REPLY_WITHIN_DAYS } from "../data/content"

interface CareersApplyProps {
  id: string
  role: string
  onRoleChange: (role: string) => void
}

const INTRO = "Applications go straight to the founders."

/** "Tell us who you are.": what to bring, beside the application form. */
export function CareersApply({ id, role, onRoleChange }: CareersApplyProps) {
  const description =
    REPLY_WITHIN_DAYS === undefined ? INTRO : `${INTRO} We reply to everyone within ${REPLY_WITHIN_DAYS} days.`

  return (
    <section id={id} aria-labelledby="careers-apply" className="bg-surface-merchant px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto grid max-w-page items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
        <div>
          <SectionIntro
            eyebrow="Apply"
            title={<span id="careers-apply">Tell us who you are.</span>}
            description={description}
          />
          <ul className="mt-8 grid gap-4">
            {APPLY_CHECKLIST.map((item, index) => (
              <Reveal as="li" key={item} delay={revealDelay(index + 1)} className="flex items-center gap-3 text-body md:text-body-lg text-ink">
                <Check className="size-5 shrink-0 text-ink" aria-hidden />
                {item}
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={revealDelay(1)}>
          <ApplyForm role={role} onRoleChange={onRoleChange} />
        </Reveal>
      </div>
    </section>
  )
}
