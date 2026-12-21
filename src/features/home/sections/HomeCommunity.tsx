import { ArrowRight } from "lucide-react"
import { AutoRail } from "@/components/animation/AutoRail"
import { Reveal } from "@/components/animation/Reveal"
import { SmartLink } from "@/components/brand/SmartLink"
import { SectionIntro } from "@/components/sections/SectionIntro"
import { cn } from "@/lib/utils"
import { COMMUNITY_POSTS, HOME_MARQUEE_MS, ROLE_TONES, type CommunityPost } from "../data/content"

/** Moova's Instagram: not given yet, so "Follow @moova_hq" shows without a link. */
const INSTAGRAM_HREF: string | undefined = undefined

/** "From the community": moments from sellers, buyers and riders, scrolling by on their own. */
export function HomeCommunity() {
  return (
    <section aria-labelledby="community-title" className="overflow-hidden bg-brand-primary py-24 md:py-[110px]">
      <div className="mx-auto flex max-w-page flex-wrap items-end justify-between gap-6 px-5 md:px-10 xl:px-20">
        <SectionIntro
          tone="dark"
          eyebrow="#MooveWithMoova"
          title={<span id="community-title">From the community</span>}
          description="Real moments from sellers, buyers and riders across Tanzania. Tag @moova_hq to be featured."
          className="max-w-[640px]"
        />
        <Reveal>
          <SmartLink
            href={INSTAGRAM_HREF}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-label font-semibold text-brand-primary motion-press"
          >
            Follow @moova_hq <ArrowRight className="size-5" aria-hidden />
          </SmartLink>
        </Reveal>
      </div>

      <Reveal className="mt-10">
        <AutoRail gap={20} loopMs={HOME_MARQUEE_MS} className="py-2">
          {COMMUNITY_POSTS.map((post) => (
            <PostCard key={post.handle} post={post} />
          ))}
        </AutoRail>
      </Reveal>
    </section>
  )
}

/** One post: the photo with its role, the handle and what they said. */
function PostCard({ post }: { post: CommunityPost }) {
  return (
    <figure className="w-[250px] shrink-0 rounded-[20px] border-2 border-ink bg-white p-2.5 sm:w-[270px]">
      <div className="relative">
        <img src={post.photo} alt={post.photoAlt} draggable={false} className="aspect-square w-full rounded-[14px] object-cover" />
        <span className={cn("absolute top-2.5 left-2.5 rounded-full border-2 border-ink px-3 py-0.5 text-label-sm font-semibold text-ink", ROLE_TONES[post.role])}>
          {post.role}
        </span>
      </div>
      <figcaption className="px-1.5 pt-3 pb-2">
        <p className="flex items-center gap-2 text-body-sm font-bold text-ink">
          <span className="grid size-6 place-items-center rounded-full bg-brand-primary text-label-sm text-white" aria-hidden>
            {post.handle[0].toUpperCase()}
          </span>
          @{post.handle}
        </p>
        <p className="mt-2 text-label-sm leading-[1.45] text-ink-soft">{post.text}</p>
      </figcaption>
    </figure>
  )
}
