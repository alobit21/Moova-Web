import { SEO } from "@/components/seo/SEO"
import { AnnouncementBar } from "@/components/layout/AnnouncementBar"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FaqSection } from "@/components/sections/FaqSection"
import { FeatureChips } from "@/components/sections/FeatureChips"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { SITE_LINKS } from "@/lib/site-links"
import { SELLER_FAQS, SELLER_TESTIMONIALS } from "../data/content"
import { SellersCta } from "../sections/SellersCta"
import { SellersFeatures } from "../sections/SellersFeatures"
import { SellersHero } from "../sections/SellersHero"
import { SellersMoovaLink } from "../sections/SellersMoovaLink"
import { SellersMoreTools } from "../sections/SellersMoreTools"
import { SellersSteps } from "../sections/SellersSteps"
import { TemplatesBlock } from "../sections/templates/TemplatesBlock"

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
        <SellersFeatures />
        <SellersSteps />
        <SellersMoovaLink />
        <SellersMoreTools />
        <TestimonialsSection
          id="seller-testimonials"
          eyebrow="What sellers say"
          title="Sellers who deliver with proof."
          items={SELLER_TESTIMONIALS}
          cardTone="bg-surface-merchant"
        />
        <SellersCta />
        <FaqSection
          id="seller-faqs"
          titleId="seller-faq"
          eyebrow="Seller FAQs"
          title="Seller questions."
          items={SELLER_FAQS}
          contact={{ label: "Contact our team", href: SITE_LINKS.contact }}
        />
        <TemplatesBlock />
      </main>
    </>
  )
}
