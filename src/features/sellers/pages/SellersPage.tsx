import { SEO } from "@/components/seo/SEO"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FeatureChips } from "@/components/sections/FeatureChips"
import { SITE_LINKS } from "@/lib/site-links"
import { SellersHero } from "../sections/SellersHero"

/** The audience pages draw their header 25px under the announcement bar (Home leaves 48px). */
const HEADER_OFFSET_PX = 25

export function SellersPage() {
  return (
    <>
      <SEO title="Moova | Sellers" />
      <AnnouncementBar />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} cta={{ label: "Get the app", href: SITE_LINKS.getApp }} showLogin={false} />
      <SellersHero />
      <main>
        <FeatureChips tone="ink" />
      </main>
    </>
  )
}
