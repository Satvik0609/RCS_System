// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import AppLayout from "./layout/AppLayout";

// import CampaignDetails from "./pages/CampaignDetails";
// import CampaignRecipients from "./pages/CampaignRecipients";
// import CampaignCreative from "./pages/CampaignCreative";
// import CampaignSchedule from "./pages/CampaignSchedule";
// import CampaignReview from "./pages/CampaignReview";
// import CampaignAnalytics from "./pages/CampaignAnalytics";


// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route element={<AppLayout />}>
//           <Route path="/" element={<Navigate to="/campaign/details" />} />

//           <Route path="/campaign/details" element={<CampaignDetails />} />
//           <Route path="/campaign/recipients" element={<CampaignRecipients />} />
//           <Route path="/campaign/creative" element={<CampaignCreative />} />
//           <Route path="/campaign/schedule" element={<CampaignSchedule />} />
//           <Route path="/campaign/review" element={<CampaignReview />} />

//           <Route path="/analytics" element={<CampaignAnalytics />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }










import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "./layout/AppLayout";

// 🔐 NEW PAGES
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";

// 📦 EXISTING PAGES
import CampaignDetails from "./pages/CampaignDetails";
import CampaignRecipients from "./pages/CampaignRecipients";
import CampaignCreative from "./pages/CampaignCreative";
import CampaignSchedule from "./pages/CampaignSchedule";
import CampaignReview from "./pages/CampaignReview";
import CampaignAnalytics from "./pages/CampaignAnalytics";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 AUTH ROUTES (NO LAYOUT) */}
        <Route path="/" element={<Login />} />
        <Route path="/reset" element={<ResetPassword />} />

        {/* 📦 MAIN APP (WITH SIDEBAR / LAYOUT) */}
        <Route element={<AppLayout />}>

          {/* Redirect after login */}
          <Route
            path="/campaign"
            element={<Navigate to="/campaign/details" />}
          />

          <Route path="/campaign/details" element={<CampaignDetails />} />
          <Route path="/campaign/recipients" element={<CampaignRecipients />} />
          <Route path="/campaign/creative" element={<CampaignCreative />} />
          <Route path="/campaign/schedule" element={<CampaignSchedule />} />
          <Route path="/campaign/review" element={<CampaignReview />} />

          <Route path="/analytics" element={<CampaignAnalytics />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}