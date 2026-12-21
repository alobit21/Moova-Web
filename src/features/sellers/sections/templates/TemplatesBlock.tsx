import { TemplatesAvailable } from "./TemplatesAvailable"
import { TemplatesGallery } from "./TemplatesGallery"
import { TemplatesHero } from "./TemplatesHero"
import { TemplatesPreview } from "./TemplatesPreview"

/** Where "Browse Moova Link templates" leads. */
const TEMPLATES_ID = "templates"

/** Moova Link templates, at the end of the Sellers page: what is coming, the six looks, whole pages and the app. */
export function TemplatesBlock() {
  return (
    <div id={TEMPLATES_ID}>
      <TemplatesHero />
      <TemplatesGallery />
      <TemplatesPreview />
      <TemplatesAvailable />
    </div>
  )
}
