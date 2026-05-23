import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import RoleRoute from './RoleRoute.jsx';

import LoginPage from '../features/auth/pages/LoginPage.jsx';
import RegisterPage from '../features/auth/pages/RegisterPage.jsx';
import ExplorePage from '../features/service/pages/ExplorePage.jsx';
import ServiceDetailPage from '../features/service/pages/ServiceDetailPage.jsx';
import BookingPage from '../features/booking/pages/BookingPage.jsx';
import MyBookingsPage from '../features/booking/pages/MyBookingsPage.jsx';
import ProviderDashboard from '../features/provider/pages/ProviderDashboard.jsx';
import ManageServicesPage from '../features/provider/pages/ManageServicesPage.jsx';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExplorePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/services/:id" element={<ServiceDetailPage />} />

        <Route
          path="/book/:serviceId"
          element={
            <ProtectedRoute>
              <RoleRoute roles={['CUSTOMER']}>
                <BookingPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookingsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <RoleRoute roles={['PROVIDER']}>
                <ProviderDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/services"
          element={
            <ProtectedRoute>
              <RoleRoute roles={['PROVIDER']}>
                <ManageServicesPage />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
