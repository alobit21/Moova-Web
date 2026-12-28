import type { CSSProperties } from "react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { RoadRider } from "@/components/brand/RoadRider"
import { SmsCard } from "@/components/brand/SmsCard"
import { EXAMPLE_NUMBER, SMS_MESSAGES } from "@/components/brand/sms-messages"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { StatusPill } from "../components/StatusPill"
import { TrackCard } from "../components/TrackCard"

/** Entrance order, continuing after the announcement bar's three items (0-2). */
const ORDER = { badge: 3, headline: 4, text: 5, card: 6, sms: 7 } as const

/** Where the rider stops on the road, from the reference. */
const RIDER_STOP = "77%"

const GLOWS: CSSProperties = {
  backgroundImage: [
    "radial-gradient(420px 420px at 11% 190px, rgb(41 102 230 / 0.34) 40%, rgb(41 102 230 / 0))",
    "radial-gradient(400px 400px at 91% 76%, rgb(255 194 51 / 0.36) 35%, rgb(255 194 51 / 0))",
  ].join(", "),
}

/** The road's lane marks: 40px dashes every 80px, starting 20px in. */
const ROAD: CSSProperties = {
  backgroundImage: "repeating-linear-gradient(90deg, var(--color-reward) 0 40px, transparent 40px 80px)",
  backgroundSize: "100% 5px",
  backgroundPosition: "20px 30px",
  backgroundRepeat: "no-repeat",
}

interface TrackingHeroProps {
  onTrack: (number: string) => void
  initialNumber: string
  searching: boolean
  error: string | null
}

/** "Where's my parcel? Right here.": the tracking form, between two of the SMS that carry the number. */
export function TrackingHero({ onTrack, initialNumber, searching, error }: TrackingHeroProps) {
  const cardRef = useScrollZoom<HTMLDivElement>()

  return (
    <section
      aria-labelledby="tracking-title"
      style={GLOWS}
      className="relative overflow-hidden bg-surface-merchant px-5 pt-[124px] pb-[210px] md:pt-[136px] lg:pb-[128px]"
    >
      <div className="absolute inset-x-0 bottom-0 h-16 bg-brand-primary" style={ROAD} aria-hidden />
      {/* Behind the form, as in the design */}
      <RoadRider stop={RIDER_STOP} className="bottom-[52px] h-[clamp(96px,10.4vw,150px)]" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-center text-center">
        <Reveal variant="hero" delay={revealDelay(ORDER.badge)}>
          <StatusPill tone="energy">Live parcel tracking</StatusPill>
        </Reveal>

        <Reveal variant="hero" delay={revealDelay(ORDER.headline)} className="mt-5">
          <h1 id="tracking-title" className="text-mobile-hero font-bold text-ink md:text-display-h1 design:text-display-hero">
            Where’s my parcel? <span className="block text-action">Right here.</span>
          </h1>
        </Reveal>

        <Reveal variant="hero" delay={revealDelay(ORDER.text)}>
          <p className="mt-5 max-w-[620px] text-body text-ink-soft md:text-body-lg">
            Enter the MOV- number from your SMS to see where your parcel is, who is bringing it and when it will arrive. No
            app, no sign-in.
          </p>
        </Reveal>

        <div ref={cardRef} className="mt-8 w-full max-w-[600px] origin-[50%_60%] text-left">
          <Reveal variant="hero" delay={revealDelay(ORDER.card)}>
            <TrackCard id="track" onTrack={onTrack} initialNumber={initialNumber} searching={searching} error={error} className="scroll-mt-[120px]" />
          </Reveal>
        </div>

        {/* Beside the form where there is room for them; under it on smaller screens */}
        <Reveal
          variant="hero"
          delay={revealDelay(ORDER.sms)}
          className="mt-8 w-[230px] text-left max-sm:w-[250px] xl:absolute xl:top-[222px] xl:-left-1 xl:mt-0 lg:max-xl:hidden"
        >
          <div className="animate-float motion-reduce:animate-none">
            <StatusPill tone="reward" className="ml-7 h-10 rotate-5 text-label">Arriving in ~12 min</StatusPill>
            <SmsCard message={SMS_MESSAGES.onTheWay} code={EXAMPLE_NUMBER} className="mt-3 rotate-7" />
          </div>
        </Reveal>
        <Reveal
          variant="hero"
          delay={revealDelay(ORDER.sms)}
          className="absolute top-[290px] right-1 hidden w-[230px] text-left xl:block"
        >
          <div className="animate-float [animation-delay:800ms] motion-reduce:animate-none">
            <SmsCard message={SMS_MESSAGES.delivered} code={EXAMPLE_NUMBER} className="-rotate-5" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
