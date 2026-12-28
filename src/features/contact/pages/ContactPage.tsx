import { SEO } from "@/components/seo/SEO"
import { CompanyTabs } from "@/components/layout/CompanyTabs"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { ContactHero } from "../sections/ContactHero"
import { ContactQuickHelp } from "../sections/ContactQuickHelp"

/** Like Company, the page has no announcement bar: its header sits 24px from the top. */
const HEADER_OFFSET_PX = 24

/** Contact Us (Company): a message to the team, the ways to reach it, and the answers already written. */
export function ContactPage() {
  return (
    <>
      <SEO
        title="Moova | Contact us"
        description="Questions about a delivery, your shop, riding with Moova or a partnership? Send our team a message."
      />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} />
      <CompanyTabs className="bg-cream pt-[104px] md:pt-[112px]" />
      <main>
        <ContactHero />
        <ContactQuickHelp />
      </main>
    </>
  )
}
