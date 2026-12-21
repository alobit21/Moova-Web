import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PARTNERS } from "../data/content"

/** "Backed by & partners": a row of logos. Hidden while there are none to show. */
export function CompanyPartners() {
  if (PARTNERS.length === 0) return null

  return (
    <section aria-labelledby="company-partners" className="bg-cream px-5 py-14 md:px-10 md:py-[60px] xl:px-20">
      <Reveal>
        <h2 id="company-partners" className="text-center text-eyebrow font-bold text-ink-muted uppercase">
          Backed by &amp; partners
        </h2>
      </Reveal>

      <ul className="mx-auto mt-10 flex max-w-[1100px] flex-wrap justify-center gap-6 md:mt-[52px]">
        {PARTNERS.map(({ name, logo }, index) => (
          <Reveal as="li" key={name} delay={revealDelay(index)} className="grid h-[72px] w-[200px] place-items-center">
            <img src={logo} alt={name} className="max-h-full max-w-full object-contain" />
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
