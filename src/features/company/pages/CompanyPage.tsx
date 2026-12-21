import { SEO } from "@/components/seo/SEO"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { CareersBlock } from "@/features/careers/sections/CareersBlock"
import { ContactBlock } from "@/features/contact/sections/ContactBlock"
import { CompanyBeta } from "../sections/CompanyBeta"
import { CompanyCta } from "../sections/CompanyCta"
import { CompanyEcosystem } from "../sections/CompanyEcosystem"
import { CompanyEv } from "../sections/CompanyEv"
import { CompanyHero } from "../sections/CompanyHero"
import { CompanyPartners } from "../sections/CompanyPartners"
import { CompanyStory } from "../sections/CompanyStory"
import { CompanyTeam } from "../sections/CompanyTeam"
import { CompanyValues } from "../sections/CompanyValues"

/** The Company page has no announcement bar: its header sits 24px from the top of the page. */
const HEADER_OFFSET_PX = 24

/** Company: Moova's story, mission, products and the people behind it, then Careers and Contact. */
export function CompanyPage() {
  return (
    <>
      <SEO
        title="Moova | Company"
        description="Building trust in African commerce, one delivery at a time. Our story, our mission and the team behind Moova."
      />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} />
      <CompanyHero />
      <main>
        <CompanyStory />
        <CompanyEv />
        <CompanyBeta />
        <CompanyValues />
        <CompanyEcosystem />
        <CompanyTeam />
        <CompanyPartners />
        <CompanyCta />
        <CareersBlock />
        <ContactBlock />
      </main>
    </>
  )
}
