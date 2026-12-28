import { Routes, Route, Navigate, useParams, useSearchParams } from "react-router-dom"
import { Landing } from "./Landing"
import { NotFoundPage } from "@/features/misc/pages/NotFoundPage"
import { RatePage } from "@/features/rating/pages/RatePage"
import { ReviewPage } from "@/features/rating/pages/ReviewPage"
import { TreelinkPage } from "@/features/treelink/pages/TreelinkPage"
import { TermsPage } from "@/features/legal/pages/TermsPage"
import { PrivacyPage } from "@/features/legal/pages/PrivacyPage"
import { DeleteAccountPage } from "@/features/legal/pages/DeleteAccountPage"
import { SellersPage } from "@/features/sellers/pages/SellersPage"
import { TemplatesPage } from "@/features/sellers/pages/TemplatesPage"
import { StoriesPage } from "@/features/stories/pages/StoriesPage"
import { RidersPage } from "@/features/riders/pages/RidersPage"
import { CustomersPage } from "@/features/customers/pages/CustomersPage"
import { CompanyPage } from "@/features/company/pages/CompanyPage"
import { OurStoryPage } from "@/features/our-story/pages/OurStoryPage"
import { CareersPage } from "@/features/careers/pages/CareersPage"
import { ContactPage } from "@/features/contact/pages/ContactPage"
import { TrackingPage } from "@/features/tracking/pages/TrackingPage"
import { TRACKING_NUMBER_PARAM, trackingPath } from "@/features/tracking/lib/tracking-link"

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/sellers" element={<SellersPage />} />
      <Route path="/templates" element={<TemplatesPage />} />
      <Route path="/stories" element={<StoriesPage />} />
      <Route path="/riders" element={<RidersPage />} />
      <Route path="/customers" element={<CustomersPage />} />
      <Route path="/company" element={<CompanyPage />} />
      <Route path="/our-story" element={<OurStoryPage />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/tracking" element={<TrackingPage />} />
      {/* The tracking addresses already sent in SMS */}
      <Route path="/track" element={<ToTracking />} />
      <Route path="/track/:orderNumber" element={<ToTracking />} />
      <Route path="/tracking/:orderNumber" element={<ToTracking />} />
      <Route path="/rate/:token" element={<RatePage />} />
      {/* The short link in the thank-you message; /feedback/:code keeps the links already sent working */}
      <Route path="/r/:code" element={<ReviewPage />} />
      <Route path="/feedback/:code" element={<ReviewPage />} />
      {/* Moova Treelink: the shop's public trust page for its bio. /s/:slug also takes a shop id (links shared earlier) */}
      <Route path="/shop/:slug/treelink" element={<TreelinkPage />} />
      <Route path="/s/:slug" element={<TreelinkPage />} />
      <Route path="/terms-and-conditions" element={<TermsPage />} />
      <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
      <Route path="/privacy-policy" element={<PrivacyPage />} />
      <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
      <Route path="/delete-account" element={<DeleteAccountPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

/** Sends an old tracking address to the Tracking page, keeping the number from its path or its query. */
function ToTracking() {
  const { orderNumber } = useParams()
  const [searchParams] = useSearchParams()
  const number = orderNumber ?? searchParams.get(TRACKING_NUMBER_PARAM)
  return <Navigate to={number ? trackingPath(number) : "/tracking"} replace />
}
