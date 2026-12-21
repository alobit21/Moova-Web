import { PhoneFrame } from "@/components/brand/PhoneFrame"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { RATING_SCREENS } from "../data/content"

/** "Rate it in one tap. Help the next buyer.": the rating link a buyer gets after delivery. */
export function CustomersRate() {
  return (
    <section id="rate" aria-labelledby="rate-title" className="bg-surface-merchant px-5 py-16 md:px-10 md:py-24 xl:px-20">
      <div className="mx-auto grid max-w-page grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
        <SectionIntro
          size="md"
          eyebrow="After delivery"
          title={<span id="rate-title">Rate it in one tap. Help the next buyer.</span>}
          description="You will get a short link after delivery. Your rating becomes a Verified Purchase review on the shop's Moova profile, so other buyers know who to trust."
          className="max-w-[520px]"
        />
        {/* The design's phones, drawn smaller so they sit with the 44px heading; smaller again on laptops and phones */}
        <div className="flex justify-center gap-6 [zoom:0.5] min-[400px]:[zoom:0.56] sm:[zoom:0.8] lg:[zoom:0.64] xl:[zoom:0.7] design:[zoom:0.74]">
          {RATING_SCREENS.map((screen, i) => (
            <Reveal key={screen.alt} delay={revealDelay(i + 1)}>
              <PhoneFrame src={screen.src} alt={screen.alt} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
