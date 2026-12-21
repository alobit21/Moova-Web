import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { SHOP_INITIALS, SHOP_STATS } from "../data/content"

/** The orbit the shops sit on, as a share of the stage: wider than tall, as in the design. */
const ORBIT = { rx: 46, ry: 45 } as const

/**
 * "Shops that turn first-time buyers into loyal customers.": the shops' initials on a dashed orbit
 * around the card. From lg the orbit shows; below it the card stands alone.
 */
export function HomeShops() {
  return (
    <section aria-labelledby="shops-title" className="overflow-hidden bg-cream px-5 py-24 md:px-10 md:py-[110px] xl:px-20">
      <div className="relative mx-auto max-w-page lg:py-[150px]">
        <Orbit />

        <Reveal className="relative mx-auto max-w-[720px]">
          <div className="rounded-[32px] border-2 border-ink bg-brand-primary px-6 py-12 text-center shadow-ink-lg sm:px-12">
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface-merchant px-3 py-1 text-label-sm font-semibold text-ink">
              <span className="size-2 rounded-full bg-trust" aria-hidden />
              Trusted by 300+ shops
            </p>
            <h2 id="shops-title" className="mx-auto mt-6 max-w-[680px] text-mobile-h2 font-bold text-white md:text-heading-h2">
              Shops that turn first-time buyers into loyal customers.
            </h2>
            <p className="mx-auto mt-4 max-w-[640px] text-body text-white md:text-[18px]">
              From Kariakoo boutiques to home bakers in Sinza, online sellers across Tanzania deliver with Moova, and their
              buyers come back.
            </p>

            <dl className="mx-auto mt-8 grid max-w-[640px] grid-cols-3 rounded-[20px] bg-white/10 py-5">
              {SHOP_STATS.map(({ value, label }, index) => (
                <div key={label} className={cn("px-2", index > 0 && "border-l border-white/25")}>
                  <dt className="text-[32px] leading-none font-bold tracking-[-0.03em] text-reward md:text-stat">{value}</dt>
                  <dd className="mt-2 text-body-sm text-white">{label}</dd>
                </div>
              ))}
            </dl>

            <SmartLink
              href={SITE_LINKS.startFree}
              className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-label font-semibold text-brand-primary motion-press"
            >
              Join them, start free <ArrowRight className="size-5" aria-hidden />
            </SmartLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** The two dashed rings and the shops' initials on the outer one. */
function Orbit() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
      <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <ellipse cx="50" cy="50" rx={ORBIT.rx} ry={ORBIT.ry} className="fill-none stroke-action" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
        <ellipse cx="50" cy="50" rx={ORBIT.rx - 8} ry={ORBIT.ry - 8} className="fill-none stroke-action" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
      </svg>

      {SHOP_INITIALS.map(({ initials, tone, angle, size }, index) => {
        const radians = (angle * Math.PI) / 180
        return (
          <Reveal
            key={initials + angle}
            delay={revealDelay(index % 7)}
            className="absolute -translate-1/2"
            style={{ left: `${50 + ORBIT.rx * Math.sin(radians)}%`, top: `${50 - ORBIT.ry * Math.cos(radians)}%` }}
          >
            <span
              className={cn("grid place-items-center rounded-full border-2 border-ink font-bold shadow-ink", tone)}
              style={{ width: size * 0.82, height: size * 0.82, fontSize: size * 0.28 }}
            >
              {initials}
            </span>
          </Reveal>
        )
      })}
    </div>
  )
}
