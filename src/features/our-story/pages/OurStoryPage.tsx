import { SEO } from "@/components/seo/SEO"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import "../our-story.css"
import { OurStoryHero } from "../sections/OurStoryHero"
import { OurStoryJourney } from "../sections/OurStoryJourney"
import { OurStoryNext } from "../sections/OurStoryNext"

/** Our Story (Company): how Moova was built, year by year. */
export function OurStoryPage() {
  return (
    <>
      <SEO
        title="Moova | Our story"
        description="From early prototypes and endless testing to working with hundreds of shops: the story of how we built Moova."
      />
      <AnnouncementBar />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader />
      <main>
        <OurStoryHero />
        <OurStoryJourney />
        <OurStoryNext />
      </main>
    </>
  )
}
