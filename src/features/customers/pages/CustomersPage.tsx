import { useEffect } from "react"
import { Phone } from "lucide-react"
import { useSearchParams } from "react-router-dom"
import { SEO } from "@/components/seo/SEO"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FaqSection } from "@/components/sections/FaqSection"
import { SITE_LINKS } from "@/lib/site-links"
import { BUYER_FAQS } from "../data/content"
import { useParcelTracking } from "../hooks/useParcelTracking"
import { TRACKING_NUMBER_PARAM } from "../lib/parcel"
import { CustomersHero, TRACK_CARD_ID } from "../sections/CustomersHero"
import { CustomersCompare } from "../sections/CustomersCompare"
import { CustomersInvite } from "../sections/CustomersInvite"
import { CustomersPerks } from "../sections/CustomersPerks"
import { CustomersRate } from "../sections/CustomersRate"
import { CustomersSteps } from "../sections/CustomersSteps"
import { CustomersTracking } from "../sections/CustomersTracking"

/** The Customers page has no announcement bar: its header sits 26px from the top of the page. */
const HEADER_OFFSET_PX = 26

/**
 * Customers: for buyers tracking a parcel. The number to track lives in the address
 * (?orderNumber=MOV-…), so tracking links and the browser's back button work.
 */
export function CustomersPage() {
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
        description="Enter the MOV- number from your SMS and follow your parcel to your door."
      />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} cta={{ label: "Track a parcel", href: `#${TRACK_CARD_ID}` }} />
      <CustomersHero onTrack={handleTrack} initialNumber={number} searching={searching} error={error} />
      <main>
        {parcel && <CustomersTracking parcel={parcel} />}
        <CustomersSteps />
        <CustomersCompare />
        <CustomersPerks />
        <CustomersRate />
        <CustomersInvite />
        <FaqSection
          id="buyer-faq"
          titleId="buyer-faq-title"
          eyebrow="Buyer questions"
          title="Questions about your parcel?"
          items={BUYER_FAQS}
          contact={{ label: "Contact support", href: SITE_LINKS.support, icon: Phone }}
          size="md"
          className="py-16 md:py-24"
        />
      </main>
    </>
  )
}
