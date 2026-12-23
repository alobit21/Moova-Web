import type { LegalDocSection } from "@/features/legal/components/LegalDocumentPage"

export const DELETE_UPDATED = "December 2026"

export const deleteSections: LegalDocSection[] = [
  {
    label: "How to ask us to delete your account",
    clauses: [
      "This page applies to the Moova Driver and Moova Merchant apps and to any other Moova account. The apps are published on Google Play under the developer name Afingege Inc, our partner, on behalf of SmartCava Company Limited (MOOVA), which operates the service and handles these requests.",
      {
        text: "To delete your account and the personal information linked to it, send us a request:",
        subclauses: [
          "By email to smartcava@moova.co.tz with the subject “Delete my Moova account”. Write from the email address on your account if you have one.",
          "Or by WhatsApp or phone on +255 753 156 659.",
        ],
      },
      "In your request include the phone number you use to log in, your name, and whether it is a Driver or a Merchant account. We will confirm that the request is really yours, for example by sending a one-time code to that phone number, before we delete anything.",
    ],
  },
  {
    label: "What we delete",
    clauses: [
      "Within 30 days of confirming your request we delete or anonymise your account information: your name, phone number, shop or business details, profile photo and shop images, push notification token, saved addresses and ratings you wrote.",
      "After deletion you cannot log in with that account. You are welcome to register again later with a new account.",
    ],
  },
  {
    label: "What we may keep",
    clauses: [
      "We keep order, delivery, payment and earnings records for the period required by law, such as tax and accounting rules, and for as long as needed to resolve a dispute or prevent fraud. We keep only what is necessary and remove your direct identifiers where we can.",
      "Information that other people hold, such as a delivery record kept by the merchant or recipient you dealt with, is not deleted by your request.",
    ],
  },
  {
    label: "Before you ask",
    clauses: [
      "Finish or cancel any delivery that is still in progress, and collect any earnings or rewards that are due to you. Pending amounts may be paid out or settled before your account is closed.",
    ],
  },
  {
    label: "If you only received a delivery",
    clauses: [
      "If you never created an account but a merchant gave us your name, phone number and address to deliver an order, you can ask us to delete or stop using that information. Contact us using the details above and quote your phone number.",
    ],
  },
  {
    label: "Other requests",
    clauses: [
      "To see, correct or limit the use of your information instead of deleting it, contact us in the same way. Read more in our Privacy Policy at moovaafrika.com/privacy-policy.",
    ],
  },
]
