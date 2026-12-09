import { LegalDocumentPage } from "@/features/legal/components/LegalDocumentPage"
import { DELETE_UPDATED, deleteSections } from "@/features/legal/data/deleteAccount"

export function DeleteAccountPage() {
  return (
    <LegalDocumentPage
      seoTitle="Moova | Delete your account"
      seoDescription="How to ask Moova to delete your Moova Driver or Moova Merchant account and the personal information linked to it."
      title="Delete your Moova account"
      intro="How to ask us to delete your Moova Driver or Moova Merchant account and your personal information, what we delete and what we may keep."
      updated={DELETE_UPDATED}
      sections={deleteSections}
    />
  )
}
