import { LegalDocumentPage } from "@/features/legal/components/LegalDocumentPage"
import { PRIVACY_UPDATED, privacySections } from "@/features/legal/data/privacyPolicy"

export function PrivacyPage() {
  return (
    <LegalDocumentPage
      seoTitle="Moova | Privacy Policy"
      seoDescription="How Moova collects, uses, shares and protects personal information in its website and the Moova Merchant and Moova Driver apps."
      title="Moova Privacy Policy"
      intro="How Moova collects, uses, shares and protects your personal information when you use our website, the Moova Merchant and Moova Driver apps, and our delivery messages."
      updated={PRIVACY_UPDATED}
      sections={privacySections}
    />
  )
}
