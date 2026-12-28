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
import { TRACKING_NUMBER_PARAM } from "@/features/customers/lib/parcel"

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
      {/* Careers and Contact are parts of the Company page */}
      <Route path="/careers" element={<Navigate to="/company#careers" replace />} />
      <Route path="/contact" element={<Navigate to="/company#contact" replace />} />
      {/* The tracking addresses already sent in SMS lead to Customers, which tracks the number in them */}
      <Route path="/tracking" element={<ToCustomers />} />
      <Route path="/track" element={<ToCustomers />} />
      <Route path="/track/:orderNumber" element={<ToCustomers />} />
      <Route path="/tracking/:orderNumber" element={<ToCustomers />} />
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

/** Sends an old tracking address to Customers, keeping the number from its path or its query. */
function ToCustomers() {
  const { orderNumber } = useParams()
  const [searchParams] = useSearchParams()
  const number = orderNumber ?? searchParams.get(TRACKING_NUMBER_PARAM)
  const to = number ? `/customers?${new URLSearchParams({ [TRACKING_NUMBER_PARAM]: number })}` : "/customers"
  return <Navigate to={to} replace />
}
