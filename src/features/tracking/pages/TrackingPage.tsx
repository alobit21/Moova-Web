import { useEffect } from "react"
import { Phone } from "lucide-react"
import { useSearchParams } from "react-router-dom"
import { SEO } from "@/components/seo/SEO"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FaqSection } from "@/components/sections/FaqSection"
import { SITE_LINKS } from "@/lib/site-links"
import { TRACKING_FAQS } from "../data/content"
import { useParcelTracking } from "../hooks/useParcelTracking"
import { TRACKING_NUMBER_PARAM } from "../lib/tracking-link"
import { TrackingDoorstep } from "../sections/TrackingDoorstep"
import { TrackingHero } from "../sections/TrackingHero"
import { TrackingLive } from "../sections/TrackingLive"
import { TrackingSellers } from "../sections/TrackingSellers"
import { TrackingSms } from "../sections/TrackingSms"

/** The header sits just under the announcement bar. */
const HEADER_OFFSET_PX = 23

/**
 * Tracking: a buyer follows their parcel. The number to track lives in the address
 * (?orderNumber=MOV-…), so tracking links and the browser's back button work.
 */
export function TrackingPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const number = searchParams.get(TRACKING_NUMBER_PARAM) ?? ""
  const { parcel, searching, error, track } = useParcelTracking()

  useEffect(() => {
    if (number) track(number)
  }, [number, track])

  function handleTrack(next: string) {
    // The same number again: track it afresh, as the address does not change
    if (next === number) track(next)
    else setSearchParams({ [TRACKING_NUMBER_PARAM]: next })
  }

  return (
    <>
      <SEO
        title={number ? `Moova | Track ${number}` : "Moova | Track your parcel"}
        description="Enter the MOV- number from your SMS to see where your parcel is, who is bringing it and when it will arrive."
      />
      <AnnouncementBar />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} />
      <main>
        <TrackingHero onTrack={handleTrack} initialNumber={number} searching={searching} error={error} />
        <TrackingLive parcel={parcel} />
        <TrackingSms />
        <TrackingDoorstep />
        <FaqSection
          id="tracking-faq"
          titleId="tracking-faq-title"
          eyebrow="Tracking questions"
          title="Questions about your parcel?"
          description="Still stuck? Our support team can see your parcel’s journey too."
          items={TRACKING_FAQS}
          contact={{ label: "Contact support", href: SITE_LINKS.support, icon: Phone }}
          size="md"
          className="py-20 md:py-[110px]"
        />
        <TrackingSellers />
      </main>
    </>
  )
}
