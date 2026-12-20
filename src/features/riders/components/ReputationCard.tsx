import driverPublicProfile from "@/assets/images/moova pngs/Driver public profile.png"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { PhoneFrame } from "@/components/brand/PhoneFrame"

/** The public profile screen is drawn 173px wide in the card. */
const SCREEN_WIDTH = 173

/** "Your level is your CV.": the rider's public profile, which shops see before they pick a rider. */
export function ReputationCard() {
  return (
    <div className="flex flex-col items-center gap-8 rounded-[32px] border-2 border-ink bg-white px-6 py-8 shadow-ink-panel md:flex-row md:justify-between md:py-[33px] md:pr-[33px] md:pl-8">
      <Reveal>
        <p className="text-eyebrow font-bold text-brand-primary uppercase">Public reputation</p>
        <h3 className="mt-[11px] text-heading-h3 font-bold tracking-[-0.015em] text-ink">Your level is your CV.</h3>
        <p className="mt-[13px] max-w-[900px] text-body text-ink-soft">
          Shops see your level, rating, deliveries and rank before they pick a rider. Every good trip makes the next
          order easier to win.
        </p>
      </Reveal>
      <Reveal delay={revealDelay(1)} className="shrink-0">
        <PhoneFrame src={driverPublicProfile} alt="The rider's public profile: level, points, deliveries and rank" width={SCREEN_WIDTH} />
      </Reveal>
    </div>
  )
}
