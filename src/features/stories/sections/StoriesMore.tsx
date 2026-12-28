import { ArrowRight, Play } from "lucide-react"
import { Reveal } from "@/components/animation/Reveal"
import { revealDelay } from "@/components/animation/reveal-timing"
import { pillButton } from "@/components/brand/pill-button"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { SITE_LINKS } from "@/lib/site-links"
import { cn } from "@/lib/utils"
import { StoryTile } from "../components/StoryTile"
import { MORE_STORIES, STORY_SECTIONS, type SellerStory, type StoryVideo } from "../data/content"

type OnPlay = (video: StoryVideo) => void

/** "Real businesses. Real delivery days.": the other stories, and an invitation to share one. */
export function StoriesMore({ onPlay }: { onPlay: OnPlay }) {
  return (
    <section id={STORY_SECTIONS.more} aria-labelledby="more-stories-title" className="bg-white px-5 pb-20 md:px-10 md:pb-[110px] xl:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionIntro
            size="lg"
            eyebrow="More seller stories"
            title={
              <span id="more-stories-title">
                Real businesses. <span className="block">Real delivery days.</span>
              </span>
            }
          />
          <Reveal delay={revealDelay(1)}>
            <p className="max-w-[380px] text-body text-ink-soft">
              Each story follows one seller: the business, the challenge, the Moova solution and what changed.
            </p>
          </Reveal>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MORE_STORIES.map((story, index) => (
            <Reveal as="li" key={story.title} delay={revealDelay(index)}>
              <StoryCard story={story} onPlay={onPlay} />
            </Reveal>
          ))}
          <Reveal as="li" delay={revealDelay(MORE_STORIES.length)} className="md:max-lg:col-span-2">
            <article className="flex h-full min-h-[340px] flex-col items-start rounded-[32px] border-2 border-ink bg-brand-primary p-8 shadow-ink-lg">
              <p className="text-eyebrow font-bold text-surface-merchant-strong uppercase">Your story next</p>
              <h3 className="mt-3 text-[26px] leading-[1.16] font-bold tracking-[-0.02em] text-white xl:text-[31px]">
                Every seller on Moova has a delivery day worth telling.
              </h3>
              <p className="mt-4 text-body text-surface-merchant-strong">
                Sell online in Tanzania and want to share how you run deliveries? We would love to film your story.
              </p>
              <div className="mt-auto pt-8">
                <SmartLink
                  href={SITE_LINKS.contact}
                  className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-label font-semibold text-brand-primary motion-press"
                >
                  Share your story <ArrowRight className="size-5" aria-hidden />
                </SmartLink>
              </div>
            </article>
          </Reveal>
        </ul>
      </div>
    </section>
  )
}

function StoryCard({ story, onPlay }: { story: SellerStory; onPlay: OnPlay }) {
  return (
    <article className={cn("h-full rounded-[32px] border-2 border-ink p-4 shadow-ink-lg", story.tone)}>
      <StoryTile picture={story.picture} onPlay={onPlay} className="aspect-[364/298] w-full rounded-3xl" />
      <div className="px-3 pt-5 pb-3">
        <p className={cn("inline-block rounded-full border-2 border-ink px-4 py-1 text-label-sm font-semibold", story.topicTone)}>{story.topic}</p>
        <p className="mt-3 text-label font-bold text-ink">{story.name}</p>
        <p className="mt-0.5 text-body-sm text-ink-soft">{story.role}</p>
        <h3 className="mt-4 text-[22px] leading-[1.27] font-semibold tracking-[-0.01em] text-ink">{story.title}</h3>
        <p className="mt-3 text-body text-ink-soft">{story.description}</p>
        <button
          type="button"
          onClick={() => onPlay(story.video)}
          className={pillButton({ variant: "secondary", size: "md", className: "mt-4 cursor-pointer" })}
        >
          {story.action} <Play className="size-4" aria-hidden />
        </button>
      </div>
    </article>
  )
}
