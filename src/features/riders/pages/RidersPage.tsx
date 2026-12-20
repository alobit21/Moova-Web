import driverLogo from "@/assets/images/logo/Driver.png"
import { SEO } from "@/components/seo/SEO"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { FaqSection } from "@/components/sections/FaqSection"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { SITE_LINKS } from "@/lib/site-links"
import { RIDER_FAQS, RIDER_TESTIMONIALS } from "../data/content"
import { RidersBodaWangu } from "../sections/RidersBodaWangu"
import { RidersCta } from "../sections/RidersCta"
import { RidersEv } from "../sections/RidersEv"
import { RidersHero } from "../sections/RidersHero"
import { RidersLevels } from "../sections/RidersLevels"
import { RidersSteps } from "../sections/RidersSteps"
import { RidersTicker } from "../sections/RidersTicker"
import { RidersWhy } from "../sections/RidersWhy"

/** The Riders page has no announcement bar: its header sits 28px from the top of the page. */
const HEADER_OFFSET_PX = 28

export function RidersPage() {
  return (
    <>
      <SEO title="Moova | Riders" />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader
        offset={HEADER_OFFSET_PX}
        logo={driverLogo}
        cta={{ label: "Join as rider", href: SITE_LINKS.joinAsRider }}
      />
      <RidersHero />
      <main>
        <RidersTicker />
        <RidersSteps />
        <RidersWhy />
        <RidersLevels />
        <RidersEv />
        <RidersBodaWangu />
        <TestimonialsSection
          id="rider-testimonials"
          eyebrow="What riders say"
          title="Riders on Moova."
          description="Placeholder quotes: replace with real rider stories before launch."
          items={RIDER_TESTIMONIALS}
          cardTone="bg-surface-rider"
          titleClassName="md:leading-[1.08]"
        />
        <FaqSection
          id="rider-faq"
          titleId="rider-faq-title"
          eyebrow="Rider FAQs"
          title="Rider questions."
          items={RIDER_FAQS}
          contact={{ label: "Talk to the rider team", href: SITE_LINKS.riderTeam }}
        />
        <RidersCta />
      </main>
    </>
  )
}
