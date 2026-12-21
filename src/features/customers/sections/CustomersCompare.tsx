import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { useScrollZoom } from "@/hooks/useScrollZoom"
import { cn } from "@/lib/utils"
import { SmsCard } from "@/components/brand/SmsCard"
import { SILENT_CHAT } from "../data/content"
import { SMS_MESSAGES } from "@/components/brand/sms-messages"

const UPDATES = [SMS_MESSAGES.created, SMS_MESSAGES.assigned, SMS_MESSAGES.onTheWay, SMS_MESSAGES.delivered]

/**
 * "You paid. Then silence.": the same order told twice, a chat that goes quiet without Moova and
 * the four SMS updates with it.
 */
export function CustomersCompare() {
  const zoomRef = useScrollZoom<HTMLDivElement>()

  return (
    <section aria-labelledby="compare-title" className="bg-ink px-5 py-16 md:px-10 md:py-24 xl:px-20">
      <SectionIntro
        align="center"
        tone="dark"
        size="md"
        eyebrow="You know this feeling"
        title={<span id="compare-title">You paid. Then silence.</span>}
        description="You found it on Instagram. You sent the money. And then the waiting started."
      />

      <div className="mx-auto mt-12 grid max-w-page grid-cols-[minmax(0,1fr)] items-start gap-6 md:mt-14 xl:gap-8 lg:grid-cols-2">
        <div ref={zoomRef}>
          <Reveal>
            <article className="rounded-[28px] bg-surface-muted p-5 md:p-7">
              <CardHeading title="Without Moova" mood="Stressed" moodTone="bg-feed-pink text-ink" titleTone="text-ink-soft" />
              <ol className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3">
                {SILENT_CHAT.map(({ time, text, state }) => (
                  <li
                    key={time}
                    className="flex min-h-[44px] items-center gap-3 py-2 rounded-[12px] border border-line bg-white px-4 text-ink-soft"
                  >
                    <span className="shrink-0 text-label-sm font-medium text-ink-muted">{time}</span>
                    <span className="min-w-0 flex-1 text-[15px] font-bold">{text}</span>
                    <span className="shrink-0 text-label-sm font-medium text-ink-muted">{state}</span>
                  </li>
                ))}
              </ol>
              <Quote className="text-ink-soft">I just want to know if it is coming.</Quote>
            </article>
          </Reveal>
        </div>

        <article className="rounded-[28px] bg-white p-5 md:p-7">
          <Reveal>
            <CardHeading title="Same order, with Moova" mood="Relieved" moodTone="bg-surface-buyer text-trust-strong" titleTone="text-ink" />
          </Reveal>
          <ol className="mt-4 grid gap-3">
            {UPDATES.map((message, i) => (
              <li key={message.title}>
                <Reveal delay={revealDelay(i + 1)}>
                  <SmsCard message={message} />
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={revealDelay(UPDATES.length + 1)}>
            <Quote className="text-trust-strong">It's 4 minutes away. I can see my rider.</Quote>
          </Reveal>
        </article>
      </div>

      <Reveal>
        <p className="mx-auto mt-12 max-w-page text-center text-[22px] leading-[1.2] font-bold md:mt-14 md:text-[26px] tracking-[-0.02em] text-reward">
          Shop with confidence. Receive with peace of mind.
        </p>
      </Reveal>
    </section>
  )
}

interface CardHeadingProps {
  title: string
  mood: string
  /** Tailwind classes for the mood pill */
  moodTone: string
  titleTone: string
}

/** A card's title and how the buyer feels, in a pill. */
function CardHeading({ title, mood, moodTone, titleTone }: CardHeadingProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h3 className={cn("text-[22px] leading-[1.2] font-bold tracking-[-0.02em] md:text-[26px]", titleTone)}>{title}</h3>
      <p
        className={cn(
          "inline-flex h-[31px] items-center gap-2 rounded-full border-2 border-ink px-4 text-label-sm font-semibold",
          moodTone
        )}
      >
        <span className="size-2 rounded-full bg-trust" aria-hidden />
        {mood}
      </p>
    </header>
  )
}

function Quote({ children, className }: { children: string; className?: string }) {
  return <p className={cn("mt-[15px] text-[18px] leading-7 font-semibold md:text-[20px] tracking-[-0.01em]", className)}>"{children}"</p>
}
