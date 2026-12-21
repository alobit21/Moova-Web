import { useSearchParams, Navigate } from "react-router-dom"
import { SEO } from "@/components/seo/SEO"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FaqSection } from "@/components/sections/FaqSection"
import { FeatureChips } from "@/components/sections/FeatureChips"
import { SITE_LINKS } from "@/lib/site-links"
import { HOME_FAQS } from "@/features/home/data/content"
import { HomeBuyers } from "@/features/home/sections/HomeBuyers"
import { HomeCommunity } from "@/features/home/sections/HomeCommunity"
import { HomeCta } from "@/features/home/sections/HomeCta"
import { HomeHero } from "@/features/home/sections/HomeHero"
import { HomeMoments } from "@/features/home/sections/HomeMoments"
import { HomePains } from "@/features/home/sections/HomePains"
import { HomePricing } from "@/features/home/sections/HomePricing"
import { HomeQuote } from "@/features/home/sections/HomeQuote"
import { HomeReputation } from "@/features/home/sections/HomeReputation"
import { HomeRiders } from "@/features/home/sections/HomeRiders"
import { HomeSellerDay } from "@/features/home/sections/HomeSellerDay"
import { HomeShops } from "@/features/home/sections/HomeShops"
import { HomeSmsUpdates } from "@/features/home/sections/HomeSmsUpdates"
import { HomeTools } from "@/features/home/sections/HomeTools"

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
        <HomeSellerDay />
        <HomePains />
        <HomeMoments />
        <HomeSmsUpdates />
        <HomeQuote />
        <HomeReputation />
        <HomeTools />
        <HomeRiders />
        <HomeBuyers />
        <HomeShops />
        <HomeCommunity />
        <HomePricing />
        {/* The footer's FAQ link lands here (/#faq) */}
        <FaqSection
          id="faq"
          titleId="home-faq"
          eyebrow="FAQs"
          title="Questions, answered."
          description="Still unsure? Our team replies within minutes."
          items={HOME_FAQS}
          contact={{ label: "Chat with us", href: SITE_LINKS.contact }}
          size="md"
        />
        <HomeCta />
      </main>
    </>
  )
}
