import { useSearchParams, Navigate } from "react-router-dom"
import { SEO } from "@/components/seo/SEO"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FeatureChips } from "@/features/home/sections/FeatureChips"
import { HomeHero } from "@/features/home/sections/HomeHero"
import { BecomeOne } from "@/features/landing/sections/BecomeOne"
import { BuiltForGrowingBusinesses } from "@/features/landing/sections/BuiltForGrowingBusinesses"
import { DeliverWithConfidence } from "@/features/landing/sections/DeliverWithConfidence"
import { DeliverySpeaks } from "@/features/landing/sections/DeliverySpeaks"
import { EverythingYouNeed } from "@/features/landing/sections/EverythingYouNeed"
import { FAQ } from "@/features/landing/sections/FAQ"
import { SecondSale } from "@/features/landing/sections/SecondSale"
import { Testimonials } from "@/features/landing/sections/Testimonials"
import { TrackingSpeaks } from "@/features/tracking/sections/TrackingSpeaks"

export function Landing() {
  const [searchParams] = useSearchParams()
  const orderNumber = searchParams.get("orderNumber")

  if (orderNumber) {
    return <Navigate to={`/tracking?orderNumber=${encodeURIComponent(orderNumber)}`} replace />
  }

  return (
    <>
      <SEO title="Moova | Home" />
      <AnnouncementBar />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader />
      {/* Leaves room for the header drawn over it */}
      <div className="bg-surface-merchant pt-[104px] sm:pt-[116px]">
        <HomeHero />
      </div>
      <main>
        <FeatureChips />
        <SecondSale />
        {/* <DeliveryJourney /> */}
        <DeliverySpeaks />
        <BecomeOne />
        <EverythingYouNeed />
        <BuiltForGrowingBusinesses />
        <TrackingSpeaks />
        <Testimonials />
        <DeliverWithConfidence />
        <FAQ />
      </main>
    </>
  )
}
