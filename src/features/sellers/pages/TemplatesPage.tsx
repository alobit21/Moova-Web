import { SEO } from "@/components/seo/SEO"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { TemplatesAvailable } from "../sections/templates/TemplatesAvailable"
import { TemplatesGallery } from "../sections/templates/TemplatesGallery"
import { TemplatesHero } from "../sections/templates/TemplatesHero"
import { TemplatesPreview } from "../sections/templates/TemplatesPreview"

/** Like Company, this page has no announcement bar: its header sits 24px from the top. */
const HEADER_OFFSET_PX = 24

/** Trusted Templates (Online Business): what is coming, the six looks, whole pages and the app. */
export function TemplatesPage() {
  return (
    <>
      <SEO
        title="Moova | Trusted Templates"
        description="Pick a Moova Link look that fits your shop. Your delivery record and verified reviews come built in, in every template."
      />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} cta={{ label: "Get the app", href: "/sellers" }} />
      <main>
        <TemplatesHero />
        <TemplatesGallery />
        <TemplatesPreview />
        <TemplatesAvailable />
      </main>
    </>
  )
}
