import { Phone } from "lucide-react"
import { Navigate, useNavigate, useSearchParams } from "react-router-dom"
import { SEO } from "@/components/seo/SEO"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FaqSection } from "@/components/sections/FaqSection"
import { TRACKING_NUMBER_PARAM, trackingPath } from "@/features/tracking/lib/tracking-link"
import { SITE_LINKS } from "@/lib/site-links"
import { BUYER_FAQS } from "../data/content"
import { CustomersHero } from "../sections/CustomersHero"
import { CustomersCompare } from "../sections/CustomersCompare"
import { CustomersInvite } from "../sections/CustomersInvite"
import { CustomersPerks } from "../sections/CustomersPerks"
import { CustomersRate } from "../sections/CustomersRate"
import { CustomersSteps } from "../sections/CustomersSteps"

/** The Customers page has no announcement bar: its header sits 26px from the top of the page. */
const HEADER_OFFSET_PX = 26

/** Customers: for buyers. A number entered in the hero is tracked on the Tracking page. */
export function CustomersPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const number = searchParams.get(TRACKING_NUMBER_PARAM)

  // Links shared while this page did the tracking itself
  if (number) return <Navigate to={trackingPath(number)} replace />

  return (
    <>
      <SEO
        title="Moova | For online buyers"
        description="Enter the MOV- number from your SMS and follow your parcel to your door."
      />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} cta={{ label: "Track a parcel", href: SITE_LINKS.track }} />
      <CustomersHero onTrack={(next) => navigate(trackingPath(next))} />
      <main>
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
