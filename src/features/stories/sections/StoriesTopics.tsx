import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { cn } from "@/lib/utils"
import { STORY_TOPICS } from "../data/content"

/** The row of topics under the hero: each scrolls to its story. */
export function StoriesTopics() {
  return (
    <nav aria-label="Story topics" className="bg-white px-5 pt-16">
      <ul className="flex flex-wrap justify-center gap-3">
        {STORY_TOPICS.map(({ label, section }, index) => (
          <Reveal as="li" key={label} delay={revealDelay(index)}>
            <a
              href={`#${section}`}
              className={cn(
                "block rounded-full border-2 px-[18px] py-2 text-[15px] leading-[21px] motion-press",
                index === 0 ? "border-ink bg-ink font-semibold text-white" : "border-line bg-white text-ink"
              )}
            >
              {label}
            </a>
          </Reveal>
        ))}
      </ul>
    </nav>
  )
}
