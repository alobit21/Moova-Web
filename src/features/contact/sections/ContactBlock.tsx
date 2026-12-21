import { ContactHero } from "./ContactHero"
import { ContactQuickHelp } from "./ContactQuickHelp"

/** Where SITE_LINKS.contact leads (the footer, every "Contact our team") */
const CONTACT_ID = "contact"

/** Contact, on the Company page: a message to the team, the ways to reach it, and the answers already written. */
export function ContactBlock() {
  return (
    <div id={CONTACT_ID}>
      <ContactHero />
      <ContactQuickHelp />
    </div>
  )
}
