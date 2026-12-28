import { useState } from "react"
import { Check } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SmsCard } from "@/components/brand/SmsCard"
import { EXAMPLE_NUMBER } from "@/components/brand/sms-messages"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useFitScale } from "@/hooks/useFitScale"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { SMS_LANGUAGES, SMS_PROMISES } from "../data/content"

/** The four cards overlap on this stage from sm; on phones they stack, tilting less. */
const STAGE_WIDTH = 580
const STAGE_FROM_PX = 560

/** Place and tilt of each card on the stage. */
const PLACES = [
  "sm:left-[4px] sm:top-[6px] rotate-1 sm:rotate-3",
  "sm:left-[277px] sm:top-[52px] -rotate-1 sm:-rotate-3",
  "sm:left-[20px] sm:top-[246px] -rotate-1 sm:-rotate-2",
  "sm:left-[279px] sm:top-[316px] rotate-1 sm:rotate-2",
]

/** "No app needed. The SMS does the tracking.": the updates a buyer gets, in Kiswahili or English. */
export function TrackingSms() {
  const [language, setLanguage] = useState(0)
  const [stageRef, fit] = useFitScale<HTMLDivElement>(STAGE_WIDTH, STAGE_FROM_PX)
  const zoomRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="tracking-sms-title" className="overflow-hidden bg-brand-primary px-5 py-20 md:px-10 md:py-[110px] xl:px-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,524px)_minmax(0,620px)] lg:justify-between lg:gap-10">
        <div>
          <SectionIntro
            tone="dark"
            eyebrow="Updates at every step"
            title={<span id="tracking-sms-title">No app needed. The SMS does the tracking.</span>}
            description="Every time the parcel moves, the buyer gets an SMS from MOOVA with a tracking link. In Kiswahili or English, on any phone."
          />

          <Reveal delay={revealDelay(1)} className="mt-7">
            <div role="group" aria-label="Language of the SMS" className="inline-flex rounded-full border-2 border-white p-1">
              {SMS_LANGUAGES.map(({ label }, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === language}
                  onClick={() => setLanguage(index)}
                  className={cn(
                    "h-9 cursor-pointer rounded-full px-5 text-label font-semibold transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-reward",
                    index === language ? "bg-white text-ink" : "text-white hover:bg-white/15"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={revealDelay(2)} className="mt-8">
            <ul className="grid gap-4">
              {SMS_PROMISES.map((promise) => (
                <li key={promise} className="flex items-center gap-3 text-body text-white">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-reward text-ink" aria-hidden>
                    <Check className="size-4" strokeWidth={2.5} />
                  </span>
                  {promise}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div ref={stageRef}>
          <div ref={zoomRef} className="origin-[50%_60%]">
            <Reveal>
              <ul
                key={language}
                style={{ zoom: fit }}
                className="relative mx-auto grid gap-4 animate-in fade-in-0 duration-500 motion-reduce:animate-none sm:block sm:h-[500px] sm:w-[580px]"
              >
                {SMS_LANGUAGES[language].messages.map((message, index) => (
                  <li key={message.title} className={cn("sm:absolute sm:w-[296px]", PLACES[index])}>
                    <SmsCard message={message} code={EXAMPLE_NUMBER} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
