import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { DOORSTEP_STEPS } from "../data/content"

/** Width of the screens in the phones, as the design draws them. */
const SCREEN_WIDTH = 224

/** "Delivered. Confirmed. Rated.": what the buyer sees once the parcel is in their hands. */
export function TrackingDoorstep() {
  return (
    <section aria-labelledby="doorstep-title" className="overflow-hidden bg-cream px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <SectionIntro
        align="center"
        eyebrow="After the doorstep"
        title={<span id="doorstep-title">Delivered. Confirmed. Rated.</span>}
        description="The journey doesn’t end at the door. Moova closes the loop for the buyer and for the shop."
        className="mx-auto max-w-[760px]"
      />

      <ol className="mx-auto mt-14 grid max-w-[1200px] gap-14 md:grid-cols-3 md:gap-6">
        {DOORSTEP_STEPS.map(({ screen, screenAlt, title, description, tilt, badgeTone }, index) => (
          <Reveal as="li" key={title} delay={revealDelay(index)} className="flex flex-col items-center text-center">
            <div className="relative md:max-lg:[zoom:0.84]">
              <PhoneFrame src={screen} alt={screenAlt} width={SCREEN_WIDTH} className={tilt} />
              <span
                className={cn(
                  "absolute -top-3 -left-8 grid size-14 place-items-center rounded-full border-2 border-ink text-label font-bold text-ink shadow-ink max-lg:-left-4",
                  badgeTone
                )}
                aria-hidden
              >
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-10 text-heading-h4 font-semibold text-ink">{title}</h3>
            <p className="mt-2 max-w-[340px] text-body text-ink-soft">{description}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
