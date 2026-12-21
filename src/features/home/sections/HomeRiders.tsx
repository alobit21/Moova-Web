import { ArrowRight, Bike } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmartLink } from "@/components/brand/SmartLink"
import { StoreBadge } from "@/components/brand/StoreBadge"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { SITE_LINKS } from "@/lib/site-links"
import { RIDER_GOAL, RIDER_SPLIT, RIDER_STATS } from "../data/content"

/** "Deliver more. Keep 80%. Reach your goal.": what a rider keeps from a delivery, and the goal it builds. */
export function HomeRiders() {
  const panelRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="home-riders-title" className="overflow-hidden bg-ink px-5 py-24 md:px-10 md:py-[120px] xl:px-20">
      <div className="mx-auto grid max-w-page items-center gap-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20">
        <div>
          <SectionIntro
            tone="dark"
            eyebrow="For riders"
            title={<span id="home-riders-title">Deliver more. Keep 80%. Reach your goal.</span>}
            description="Moova brings delivery requests from shops near you. On every trip you keep 80%; Moova's kijumbe is 20%, nothing hidden. Set a goal and watch every trip move you closer."
          />

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {RIDER_STATS.map(({ value, label }, index) => (
              <Reveal key={label} delay={revealDelay(index + 1)}>
                <dt className="text-[36px] leading-none font-bold tracking-[-0.03em] text-reward md:text-stat">{value}</dt>
                <dd className="mt-2 text-body-sm text-white md:text-body">{label}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={revealDelay(4)} className="mt-8 flex flex-wrap items-center gap-4">
            <SmartLink
              href="/riders"
              className="inline-flex h-14 items-center gap-2.5 rounded-full bg-white px-8 text-[17px] font-semibold text-brand-primary motion-press"
            >
              Become a Moova rider <ArrowRight className="size-5" aria-hidden />
            </SmartLink>
            <StoreBadge store="googlePlay" href={SITE_LINKS.driverGooglePlay} tone="light" />
          </Reveal>
        </div>

        <div ref={panelRef}>
          <Reveal>
            <div className="animate-float motion-reduce:animate-none" style={{ animationDelay: "1200ms" }}>
              <SplitCard />
              <GoalPanel />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** One delivery's fee, split between the rider's 80% and Moova's 20%. */
function SplitCard() {
  return (
    <article className="relative rounded-[24px] bg-white p-6">
      <p className="text-eyebrow font-bold text-brand-primary uppercase">One delivery, broken down</p>
      <p className="mt-3 flex items-baseline justify-between text-body text-ink-soft">
        Delivery fee <span className="text-[24px] font-bold text-ink">{RIDER_SPLIT.fee}</span>
      </p>
      <div className="mt-3 flex h-4 overflow-hidden rounded-full border-2 border-ink" aria-hidden>
        <span className="bg-trust" style={{ width: `${RIDER_SPLIT.keptShare}%` }} />
        <span className="flex-1 bg-reward" />
      </div>
      <p className="mt-4 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-body font-semibold text-ink">
          <span className="size-2.5 rounded-full bg-trust" aria-hidden />
          You keep · 80%
        </span>
        <span className="text-[26px] font-bold text-trust-strong">{RIDER_SPLIT.kept}</span>
      </p>
      <p className="mt-2 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-body font-semibold text-ink-soft">
          <span className="size-2.5 rounded-full bg-reward" aria-hidden />
          Moova kijumbe · 20%
        </span>
        <span className="text-[22px] font-semibold text-ink-soft">{RIDER_SPLIT.kijumbe}</span>
      </p>
      <p className="mt-3 text-label-sm text-ink-muted">Kijumbe is Moova's service fee: one simple 20%, no hidden charges.</p>
      <p className="absolute -right-3 -bottom-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-reward px-3 py-1 text-label-sm font-semibold text-ink">
        <span className="size-2 rounded-full bg-trust" aria-hidden />
        Every trip: +10 points
      </p>
    </article>
  )
}

/** The rider's goal and how far the trips have brought it. */
function GoalPanel() {
  return (
    <div className="mt-8 px-2 text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-eyebrow font-bold text-reward uppercase">My goal</p>
          <p className="mt-1 text-[26px] font-bold">{RIDER_GOAL.title}</p>
        </div>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-reward text-ink" aria-hidden>
          <Bike className="size-6" />
        </span>
      </div>
      <p className="mt-3 text-[40px] leading-none font-bold tracking-[-0.03em]">{RIDER_GOAL.saved}</p>
      <p className="mt-1 text-label-sm">saved of {RIDER_GOAL.target} goal</p>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20" aria-hidden>
        <span className="block h-full rounded-full bg-reward" style={{ width: `${RIDER_GOAL.reached}%` }} />
      </div>
      <p className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-body font-bold text-reward">{RIDER_GOAL.reached}% reached</span>
        <span className="text-label-sm font-medium">{RIDER_GOAL.eta}</span>
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {RIDER_GOAL.chips.map((chip) => (
          <li key={chip} className="rounded-full bg-white/15 px-3 py-1.5 text-label-sm font-semibold">
            {chip}
          </li>
        ))}
      </ul>
    </div>
  )
}
