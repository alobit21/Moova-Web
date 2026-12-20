import { Routes, Route, Navigate } from "react-router-dom"
import { TrackingPage } from "@/features/tracking/pages/TrackingPage"
import { Landing } from "./Landing"
import { NotFoundPage } from "@/features/misc/pages/NotFoundPage"
import { RatePage } from "@/features/rating/pages/RatePage"
import { ReviewPage } from "@/features/rating/pages/ReviewPage"
import { TreelinkPage } from "@/features/treelink/pages/TreelinkPage"
import { TermsPage } from "@/features/legal/pages/TermsPage"
import { PrivacyPage } from "@/features/legal/pages/PrivacyPage"
import { DeleteAccountPage } from "@/features/legal/pages/DeleteAccountPage"
import { SellersPage } from "@/features/sellers/pages/SellersPage"
import { RidersPage } from "@/features/riders/pages/RidersPage"

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/sellers" element={<SellersPage />} />
      <Route path="/riders" element={<RidersPage />} />
      <Route path="/tracking" element={<TrackingPage />} />
      <Route path="/track" element={<TrackingPage />} />
      <Route path="/track/:orderNumber" element={<TrackingPage />} />
      <Route path="/tracking/:orderNumber" element={<TrackingPage />} />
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
