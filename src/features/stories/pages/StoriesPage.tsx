import { useState } from "react"
import { SEO } from "@/components/seo/SEO"
import { VideoLightbox } from "@/components/brand/VideoLightbox"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { STORY_SECTIONS, type StoryVideo } from "../data/content"
import { StoriesCta } from "../sections/StoriesCta"
import { StoriesFeatured } from "../sections/StoriesFeatured"
import { StoriesHero } from "../sections/StoriesHero"
import { StoriesMore } from "../sections/StoriesMore"
import { StoriesRona } from "../sections/StoriesRona"
import { StoriesSmartSales } from "../sections/StoriesSmartSales"
import { StoriesTools } from "../sections/StoriesTools"
import { StoriesTopics } from "../sections/StoriesTopics"

/** Like Sellers, the header sits just under the announcement bar. */
const HEADER_OFFSET_PX = 25

/** Seller stories (Online Business): real sellers on how they run their deliveries with Moova. */
export function StoriesPage() {
  const [video, setVideo] = useState<StoryVideo | null>(null)
  const [playing, setPlaying] = useState(false)

  const play = (next: StoryVideo) => {
    setVideo(next)
    setPlaying(true)
  }

  return (
    <>
      <SEO
        title="Moova | Seller stories"
        description="Meet the online sellers who are building their businesses and creating better customer experiences with Moova."
      />
      <AnnouncementBar />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} cta={{ label: "Get the app", href: `#${STORY_SECTIONS.join}` }} />
      <main>
        <StoriesHero onPlay={play} />
        <StoriesTopics />
        <StoriesFeatured onPlay={play} />
        <StoriesMore onPlay={play} />
        <StoriesRona />
        <StoriesSmartSales onPlay={play} />
        <StoriesTools />
        <StoriesCta />
      </main>
      <VideoLightbox video={video} open={playing} onClose={() => setPlaying(false)} />
    </>
  )
}
