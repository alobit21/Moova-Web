import type { LegalDocSection } from "@/features/legal/components/LegalDocumentPage"

export const PRIVACY_UPDATED = "December 2026"

export const privacySections: LegalDocSection[] = [
  {
    label: "Who we are",
    clauses: [
      "MOOVA is an AI-powered last-mile delivery and customer trust platform operated by SmartCava Company Limited, a company registered in the United Republic of Tanzania (“Moova”, “we”, “us” or “our”).",
      "This Privacy Policy explains what personal information we collect, why we collect it, who we share it with, how long we keep it and what choices you have. It covers the Moova website (moovaafrika.com), the Moova Merchant app, the Moova Driver app, our order tracking and feedback pages, and the SMS and WhatsApp messages we send about deliveries.",
      "The Moova Merchant and Moova Driver apps are published on Google Play under the developer name Afingege Inc, our partner, on behalf of SmartCava Company Limited (MOOVA). Afingege Inc only publishes the apps; SmartCava Company Limited operates the service.",
      "We are the controller of the personal information described in this policy. You can reach us at smartcava@moova.co.tz or on +255 753 156 659.",
    ],
  },
  {
    label: "Information we collect",
    clauses: [
      {
        text: "Depending on how you use Moova, we collect:",
        subclauses: [
          "Account information: your name, phone number, email address, city or region, shop or business name and details, and the profile photo or shop images you add. We verify your phone number with a one-time code sent by SMS or WhatsApp.",
          "Order and delivery information: pickup and delivery addresses, the recipient’s name and phone number, the items being delivered, delivery fees, order status and delivery history.",
          "Location: for drivers, the device’s precise location while the Moova Driver app is online and tracking a delivery, including while the app runs in the background with a visible notification. For merchants, the location you choose when setting a shop or pickup address. Recipients can see the live location of their delivery on the tracking page.",
          "Photos: images you choose from your gallery, such as a profile photo, shop photo or product photo. We do not read your other photos.",
          "Driver verification information: for drivers, your national ID (NIDA) number, vehicle type and licence plate number, and photos of your driving licence, vehicle registration (logbook), LATRA card and, if you choose to add it, your insurance card. We use these only to check that you may work as a driver and to keep deliveries safe, and our team reviews them.",
          "Ratings and feedback: ratings and comments a recipient or merchant leaves about a delivery or a shop.",
          "Earnings and rewards records: for drivers, records of deliveries, earnings and rewards, and the mobile money number used for payouts where applicable.",
          "Device and technical information: a push notification token, device model and operating system, app version, IP address, crash and diagnostic logs, and how the apps are used.",
          "Messages: records that a delivery SMS or WhatsApp message was sent to a phone number, and whether it was delivered.",
        ],
      },
      "A person who only receives a delivery from a merchant does not have an account with us. We hold that person’s name, phone number, address and delivery details because the merchant gave them to us to arrange the delivery.",
    ],
  },
  {
    label: "How we use information",
    clauses: [
      {
        text: "We use personal information to:",
        subclauses: [
          "create and secure accounts and verify phone numbers;",
          "verify drivers’ identity and vehicle documents before they can take deliveries;",
          "arrange, assign, track and complete deliveries, and tell merchants, drivers and recipients what is happening with an order;",
          "send delivery updates and one-time codes by SMS, WhatsApp and push notification;",
          "show live delivery tracking and let recipients rate their delivery;",
          "calculate fees, earnings and rewards and run driver programmes such as Mchezo;",
          "prevent fraud and abuse, keep our systems secure and fix problems;",
          "improve the apps and understand how they are used; and",
          "meet our legal and regulatory obligations.",
        ],
      },
      "We do not sell your personal information and we do not use it to show advertising.",
    ],
  },
  {
    label: "Why we may process your information",
    clauses: [
      "We process personal information where it is needed to provide the delivery service you or the merchant asked for, where you have given consent (for example to location access on your device), where we are required to by law, or where we have a legitimate interest in running, securing and improving Moova that is not outweighed by your rights.",
      "Where we rely on consent you can withdraw it at any time, for example by turning off location or notification permission in your device settings or by contacting us. Withdrawing consent may mean some features stop working.",
    ],
  },
  {
    label: "Who we share information with",
    clauses: [
      "Other people in a delivery. To complete a delivery, a driver sees the pickup and delivery addresses and the recipient’s name and phone number; a recipient sees the driver’s name, phone number and live location on the tracking page; and a merchant sees the status and details of its own orders.",
      {
        text: "Service providers who process information for us:",
        subclauses: [
          "Beem Africa, to send SMS messages;",
          "Notify Africa and the WhatsApp Business Platform (Meta), to send WhatsApp messages;",
          "Google, for push notifications (Firebase Cloud Messaging), app analytics (Firebase Analytics, in the Merchant app) and maps (Google Maps);",
          "Cloudinary, to store and deliver images; and",
          "our cloud hosting and infrastructure providers.",
        ],
      },
      "These providers may only use the information to provide their service to us. Some of them process information outside Tanzania; where that happens we rely on appropriate safeguards as required by applicable law.",
      "We may disclose information where the law requires it, to respond to a lawful request from a public authority, or to protect the rights, safety and property of Moova, our users or others.",
    ],
  },
  {
    label: "Location information",
    clauses: [
      "The Moova Driver app uses a foreground service with a persistent notification to share a driver’s location while the driver is online, so that merchants and recipients can follow a delivery. Location is collected only while the driver is online. A driver can go offline or revoke the location permission in device settings at any time.",
      "The Moova Merchant app asks for location only when you use a feature that needs it, such as setting a pickup address. It does not collect your location in the background.",
    ],
  },
  {
    label: "How long we keep information",
    clauses: [
      "We keep account information for as long as the account is active. When an account is deleted we erase or anonymise its personal information within 30 days, apart from the records described below.",
      "We keep order, delivery, payment and earnings records for the period required by applicable law, such as tax and accounting rules, and for as long as needed to resolve disputes. Technical logs are kept for a shorter period and then deleted.",
      "Driver verification documents are kept while the account is active and erased or anonymised within 30 days of deletion, unless the law requires us to keep them.",
    ],
  },
  {
    label: "Security",
    clauses: [
      "We protect information with encryption in transit (HTTPS), access controls and monitoring. No system is completely secure, so we cannot guarantee absolute security, but we work to protect your information and fix weaknesses when we find them.",
      "Keep your phone and the one-time codes we send you private, and tell us at once if you think someone else has accessed your account.",
    ],
  },
  {
    label: "Your rights and choices",
    clauses: [
      {
        text: "Under applicable data protection law you may have the right to:",
        subclauses: [
          "ask what personal information we hold about you and receive a copy;",
          "ask us to correct information that is wrong or incomplete;",
          "ask us to delete your information (see our Delete account page at moovaafrika.com/delete-account);",
          "object to or ask us to limit certain processing, and withdraw consent you gave; and",
          "complain to the Personal Data Protection Commission of Tanzania.",
        ],
      },
      "To use any of these rights, contact us using the details in section 12. We may need to confirm who you are first, and we will respond within a reasonable time.",
    ],
  },
  {
    label: "Children",
    clauses: [
      "Moova is not intended for people under 18 and we do not knowingly collect personal information from children. If you believe a child has given us personal information, contact us and we will delete it.",
    ],
  },
  {
    label: "Changes to this policy",
    clauses: [
      "We may update this policy from time to time. The date at the top shows when it was last changed. If a change is significant we will tell you through the apps or by another suitable means.",
    ],
  },
  {
    label: "Contact us",
    clauses: [
      "SmartCava Company Limited (MOOVA), Tanzania. Email: smartcava@moova.co.tz. Phone and WhatsApp: +255 753 156 659.",
    ],
  },
]
