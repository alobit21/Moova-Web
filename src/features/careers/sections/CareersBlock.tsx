import { useState } from "react"
import { CareersApply } from "./CareersApply"
import { CareersHero } from "./CareersHero"
import { CareersHiring } from "./CareersHiring"
import { CareersMission } from "./CareersMission"
import { CareersRoles } from "./CareersRoles"
import { CareersTraits } from "./CareersTraits"

/** Where SITE_LINKS.careers leads (the footer, "See open roles" in the team section) */
const CAREERS_ID = "careers"
/** Where "See open roles" and "Send your application" lead. */
const ROLES_ID = "roles"
const APPLY_ID = "apply"

/** Careers, on the Company page: why join Moova, the open roles, how hiring works and the application form. */
export function CareersBlock() {
  // An open role's Apply chooses that role in the form
  const [role, setRole] = useState("")

  return (
    <div id={CAREERS_ID}>
      <CareersHero rolesId={ROLES_ID} applyId={APPLY_ID} />
      <CareersMission />
      <CareersTraits />
      <CareersRoles id={ROLES_ID} applyId={APPLY_ID} onApply={setRole} />
      <CareersHiring />
      <CareersApply id={APPLY_ID} role={role} onRoleChange={setRole} />
    </div>
  )
}
