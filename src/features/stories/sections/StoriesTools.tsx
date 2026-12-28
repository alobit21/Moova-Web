import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { STORY_TOOLS } from "../data/content"

/** "Same challenges. Built-in solutions.": the tool behind each story. */
export function StoriesTools() {
  return (
    <section aria-labelledby="story-tools-title" className="bg-white px-5 pt-20 pb-20 md:px-10 md:pt-32 md:pb-[120px] xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <SectionIntro
          align="center"
          size="lg"
          eyebrow="The Moova tools behind these stories"
          title={<span id="story-tools-title">Same challenges. Built-in solutions.</span>}
        />

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {STORY_TOOLS.map(({ icon: Icon, title, description, action, section, tone }, index) => (
            <Reveal as="li" key={title} delay={revealDelay(index)}>
              <a href={`#${section}`} className={cn("block h-full rounded-[24px] border-2 border-ink p-6 motion-lift lg:p-8", tone)}>
                <span className="grid size-14 place-items-center rounded-[14px] border-2 border-ink bg-white text-ink">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-4 text-heading-h4 font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-body text-ink-soft">{description}</p>
                <span className="mt-4 inline-flex items-center gap-3 text-label font-semibold text-brand-primary">
                  {action} <ArrowRight className="size-[18px] shrink-0" aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
