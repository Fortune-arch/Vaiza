import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { TenantProvider } from "./contexts/TenantContext";
import { AgentProvider } from "./contexts/AgentContext";
import { LandlordProvider } from "./contexts/LandlordContext";
import Navbar from "./components/Navbar";
import TenantLayout from "./components/tenant/TenantLayout";
import AgentLayout from "./components/agent/AgentLayout";
import LandlordLayout from "./components/landlord/LandlordLayout";
import SignupLogin from "./components/shared/SignupLogin";
import HomeBrowse from "./screens/HomeBrowse";
import ListingDetail from "./screens/ListingDetail";

import LandlordDashboard from "./screens/landlord/LandlordDashboard";
import LandlordVerify from "./screens/landlord/LandlordVerify";
import LandlordProperties from "./screens/landlord/LandlordProperties";
import AddProperty from "./screens/landlord/AddProperty";
import LandlordPropertyDetail from "./screens/landlord/LandlordPropertyDetail";
import LandlordAgents from "./screens/landlord/LandlordAgents";
import LandlordSelfAgent from "./screens/landlord/LandlordSelfAgent";
import LandlordProfile from "./screens/landlord/LandlordProfile";
import LandlordSettings from "./screens/landlord/LandlordSettings";

import VerifyNIN from "./screens/tenant/VerifyNIN";
import RequestInspection from "./screens/tenant/RequestInspection";
import RequestSuccess from "./screens/tenant/RequestSuccess";
import MyBookings from "./screens/tenant/MyBookings";
import BookingDetail from "./screens/tenant/BookingDetail";
import PayInspectionFee from "./screens/tenant/PayInspectionFee";
import CancelAppointment from "./screens/tenant/CancelAppointment";
import CodeEntry from "./screens/tenant/CodeEntry";
import PostInspectionDecision from "./screens/tenant/PostInspectionDecision";
import ConfirmArrangement from "./screens/tenant/ConfirmArrangement";
import MoveInRecord from "./screens/tenant/MoveInRecord";
import LeaveReview from "./screens/tenant/LeaveReview";
import TenantProfile from "./screens/tenant/TenantProfile";
import SavedProperties from "./screens/tenant/SavedProperties";

import AgentVerify from "./screens/agent/AgentVerify";
import AgentDashboard from "./screens/agent/AgentDashboard";
import IncomingRequests from "./screens/agent/IncomingRequests";
import TodaysAppointments from "./screens/agent/TodaysAppointments";
import AppointmentDetail from "./screens/agent/AppointmentDetail";
import ClockIn from "./screens/agent/ClockIn";
import ShowCode from "./screens/agent/ShowCode";
import ConfirmArrangementAgent from "./screens/agent/ConfirmArrangementAgent";
import CancelAppointmentAgent from "./screens/agent/CancelAppointmentAgent";
import NoShowAppeal from "./screens/agent/NoShowAppeal";
import MyProperties from "./screens/agent/MyProperties";
import AttachProperty from "./screens/agent/AttachProperty";
import OfferDetail from "./screens/agent/OfferDetail";
import Availability from "./screens/agent/Availability";
import Billing from "./screens/agent/Billing";
import MyReviews from "./screens/agent/MyReviews";
import AgentProfile from "./screens/agent/AgentProfile";

const App = () => {
  return (
    <AuthProvider>
      <TenantProvider>
        <AgentProvider>
          <LandlordProvider>
            <Router>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Navbar />
                      <HomeBrowse />
                    </>
                  }
                />
                <Route
                  path="/listing/:id"
                  element={
                    <>
                      <Navbar />
                      <ListingDetail />
                    </>
                  }
                />
                <Route path="/login" element={<SignupLogin />} />
                <Route path="/signup" element={<SignupLogin />} />

            <Route path="/tenant" element={<TenantLayout />}>
              <Route index element={<MyBookings />} />
              <Route path="verify-nin" element={<VerifyNIN />} />
              <Route path="request-inspection/:listingId" element={<RequestInspection />} />
              <Route path="request-success/:bookingId" element={<RequestSuccess />} />
              <Route path="bookings" element={<MyBookings />} />
              <Route path="bookings/:id" element={<BookingDetail />} />
              <Route path="bookings/:id/pay" element={<PayInspectionFee />} />
              <Route path="bookings/:id/cancel" element={<CancelAppointment />} />
              <Route path="bookings/:id/code-entry" element={<CodeEntry />} />
              <Route path="bookings/:id/decision" element={<PostInspectionDecision />} />
              <Route path="bookings/:id/confirm" element={<ConfirmArrangement />} />
              <Route path="bookings/:id/move-in" element={<MoveInRecord />} />
              <Route path="bookings/:id/review" element={<LeaveReview />} />
              <Route path="profile" element={<TenantProfile />} />
              <Route path="saved" element={<SavedProperties />} />
            </Route>

            <Route path="/agent" element={<AgentLayout />}>
              <Route index element={<AgentDashboard />} />
              <Route path="verify" element={<AgentVerify />} />
              <Route path="requests" element={<IncomingRequests />} />
              <Route path="appointments" element={<TodaysAppointments />} />
              <Route path="appointments/:id" element={<AppointmentDetail />} />
              <Route path="appointments/:id/clock-in" element={<ClockIn />} />
              <Route path="appointments/:id/code" element={<ShowCode />} />
              <Route path="appointments/:id/confirm" element={<ConfirmArrangementAgent />} />
              <Route path="appointments/:id/cancel" element={<CancelAppointmentAgent />} />
              <Route path="appointments/:id/no-show" element={<NoShowAppeal />} />
              <Route path="properties" element={<MyProperties />} />
              <Route path="attach" element={<AttachProperty />} />
              <Route path="attach/offers/:offerId" element={<OfferDetail />} />
              <Route path="availability" element={<Availability />} />
              <Route path="billing" element={<Billing />} />
              <Route path="reviews" element={<MyReviews />} />
              <Route path="profile" element={<AgentProfile />} />
            </Route>

            <Route path="/landlord/verify" element={<LandlordVerify />} />

            <Route path="/landlord" element={<LandlordLayout />}>
              <Route index element={<Navigate to="/landlord/dashboard" replace />} />
              <Route path="dashboard" element={<LandlordDashboard />} />
              <Route path="properties" element={<LandlordProperties />} />
              <Route path="properties/new" element={<AddProperty />} />
              <Route path="properties/:id" element={<LandlordPropertyDetail />} />
              <Route
                path="agents"
                element={<LandlordAgents />}
              />
              <Route
                path="agents/self-agent"
                element={<LandlordSelfAgent />}
              />
              <Route
                path="profile"
                element={<LandlordProfile />}
              />
              <Route
                path="settings"
                element={<LandlordSettings />}
              />
            </Route>
          </Routes>
        </Router>
      </LandlordProvider>
      </AgentProvider>
      </TenantProvider>
    </AuthProvider>
  );
};

export default App;
