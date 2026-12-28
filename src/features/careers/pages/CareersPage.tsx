import { useState } from "react"
import { SEO } from "@/components/seo/SEO"
import { CompanyTabs } from "@/components/layout/CompanyTabs"
import { SiteHeader } from "@/components/layout/SiteHeader"
import { CareersApply } from "../sections/CareersApply"
import { CareersHero } from "../sections/CareersHero"
import { CareersHiring } from "../sections/CareersHiring"
import { CareersMission } from "../sections/CareersMission"
import { CareersRoles } from "../sections/CareersRoles"
import { CareersTraits } from "../sections/CareersTraits"

/** Like Company, the page has no announcement bar: its header sits 24px from the top. */
const HEADER_OFFSET_PX = 24
/** Where "See open roles" and "Send your application" lead. */
const ROLES_ID = "roles"
const APPLY_ID = "apply"

/** Careers (Company): why join Moova, the open roles, how hiring works and the application form. */
export function CareersPage() {
  // An open role's Apply chooses that role in the form
  const [role, setRole] = useState("")

  return (
    <>
      <SEO
        title="Moova | Careers"
        description="Help us build trust into African commerce. See the open roles at Moova in Dar es Salaam and send your application."
      />
      {/* A direct child of the page, so it stays pinned all the way down */}
      <SiteHeader offset={HEADER_OFFSET_PX} />
      <CompanyTabs className="bg-cream pt-[104px] md:pt-[112px]" />
      <main>
        <CareersHero rolesId={ROLES_ID} applyId={APPLY_ID} />
        <CareersMission />
        <CareersTraits />
        <CareersRoles id={ROLES_ID} applyId={APPLY_ID} onApply={setRole} />
        <CareersHiring />
        <CareersApply id={APPLY_ID} role={role} onRoleChange={setRole} />
      </main>
    </>
  )
}
