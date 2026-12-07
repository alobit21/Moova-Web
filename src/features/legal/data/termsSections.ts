/** A numbered clause: plain text, or text followed by lettered sub-clauses a), b), c)... */
export type Clause = string | { text: string; subclauses: string[] }

export interface TermsSection {
  id: string
  label: string
  number: number
}

export interface ContentsItem {
  id: string
  label: string
}

export const termsSections: TermsSection[] = [
  { id: 'section-1', label: 'Definitions and interpretation', number: 1 },
  { id: 'section-2', label: 'About Moova', number: 2 },
  { id: 'section-3', label: 'Website terms of use', number: 3 },
  { id: 'section-4', label: 'Grant of licence', number: 4 },
  { id: 'section-5', label: 'Restrictions on use', number: 5 },
  { id: 'section-6', label: 'Use of the Services', number: 6 },
  { id: 'section-7', label: 'Payment services and transactions', number: 7 },
  { id: 'section-8', label: 'Fees and charges', number: 8 },
  { id: 'section-9', label: 'Personal information and data', number: 9 },
  { id: 'section-10', label: 'Marketing communications', number: 10 },
  { id: 'section-11', label: 'User responsibilities', number: 11 },
  { id: 'section-12', label: 'Intellectual property', number: 12 },
  { id: 'section-13', label: 'Third-party services and links', number: 13 },
  { id: 'section-14', label: 'Website information and disclosures', number: 14 },
  { id: 'section-15', label: 'Cookies and website technologies', number: 15 },
  { id: 'section-16', label: 'Service availability and potential disruption', number: 16 },
  { id: 'section-17', label: 'Exclusion and limitation of liability', number: 17 },
  { id: 'section-18', label: 'Indemnity', number: 18 },
  { id: 'section-19', label: 'Suspension and termination', number: 19 },
  { id: 'section-20', label: 'Effect of termination', number: 20 },
  { id: 'section-21', label: 'Confidentiality', number: 21 },
  { id: 'section-22', label: 'Complaints and customer support', number: 22 },
  { id: 'section-23', label: 'Communication', number: 23 },
  { id: 'section-24', label: 'Amendment of these terms', number: 24 },
  { id: 'section-25', label: 'Assignment', number: 25 },
  { id: 'section-26', label: 'No waiver', number: 26 },
  { id: 'section-27', label: 'Severability', number: 27 },
  { id: 'section-28', label: 'Entire agreement', number: 28 },
  { id: 'section-29', label: 'Governing law', number: 29 },
  { id: 'section-30', label: 'Regulatory and corporate disclosures', number: 30 },
  { id: 'section-31', label: 'Privacy policy', number: 31 },
  { id: 'section-32', label: 'General', number: 32 },
  { id: 'section-33', label: 'Contact details', number: 33 },
]

export const contentsItems: ContentsItem[] = [
  { id: 'introduction', label: 'Introduction' },
  ...termsSections.map(({ id, label }) => ({ id, label })),
  { id: 'acceptance', label: 'Acceptance' },
]

export const definitions: [term: string, definition: string][] = [
  ['Account', 'An account created by or on behalf of a User or Customer for accessing or receiving the Company’s Services.'],
  ['Company', '“Company”, “SMARTCAVA COMPANY LIMITED”, “we”, “us” or “our”.'],
  ['Customer', 'Any person, business, institution, organisation or other entity obtaining or using any of MOOVA’s Services.'],
  ['Data', 'Information, records, documents, files, content, personal information and other material submitted, transmitted, stored, processed or otherwise made available through the Website, Platform or Services.'],
  ['Credentials', 'Usernames, passwords, PINs, authentication codes, access codes, security tokens and other information used to access an Account or Service.'],
  ['Intellectual Property Rights', 'Copyrights, trademarks, trade names, patents, designs, database rights, software rights, confidential information, know-how and all other intellectual property rights recognised under applicable law.'],
  ['Platform', 'Any website, web portal, software application, technological infrastructure, system, interface or digital environment operated, managed or made available by MOOVA.'],
  ['Services', 'The payment systems, payment technology, data processing, hosting, web portal, information technology, information services and other technology-enabled services provided by MOOVA from time to time.'],
  ['Service Provider', 'Any third party, financial institution, payment system provider, telecommunications provider, technology provider, data processor or other service provider engaged or utilized in connection with the Services.'],
  ['User', 'Any individual or legal person accessing or using the Website, Platform or Services.'],
  ['Website', 'The website operated by MOOVA, including any pages, sub-pages, portals, interfaces, content and functionality made available through the Website.'],
]

export const introductionClauses: Clause[] = [
  'Please carefully read and understand these Terms and Conditions (“T&Cs”), together with any amendments made thereto from time to time by MOOVA AFRICA (“MOOVA”), before accessing the Website, Platform or making use of any of the Services.',
  'By accessing the Website or Platform, registering an Account, submitting information, requesting or using any of the Services, you agree to be bound by these T&Cs.',
  'These T&Cs, together with MOOVA’s Privacy Policy/Privacy Notice and any other terms specifically applicable to a particular Service, constitute the terms and conditions applicable to your use of the Website, Platform and Services.',
  'MOOVA may amend these T&Cs where reasonably necessary to comply with applicable law, regulatory requirements, security requirements, changes to its business operations, technology or Services.',
  'Where MOOVA makes a material amendment to these T&Cs, MOOVA shall, where reasonably practicable, provide reasonable notice through the Website, Platform, email, SMS or another appropriate electronic or durable medium.',
  'Any amendment or variation shall take effect on the date specified in the relevant notice or, where no date is specified, upon publication through the Website or Platform.',
  'Your continued access to or use of the Website, Platform or Services following the effective date of an amendment constitutes your acceptance of the amended T&Cs.',
  'The use of the Website or Platform may be monitored, tracked and recorded for legitimate business, security, service improvement, fraud prevention, compliance and other lawful purposes. Where consent is legally required, the relevant consent shall be obtained in accordance with applicable law.',
  'If you do not agree with these T&Cs or any part thereof, you should not access or use the Website, Platform or Services.',
  'Where acceptance of these T&Cs is required before registration or use of a Service, you shall be deemed to have accepted them by clicking the relevant “Accept”, “Agree”, “Sign Up”, “Register” or similar button or by otherwise proceeding to use the relevant Service.',
]
