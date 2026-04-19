import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';
import { LoginPage } from '../pages/auth/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { VerifyOtpPage } from '../pages/auth/VerifyOtpPage';
import { CustomerDashboard } from '../pages/dashboard/CustomerDashboard';
import { VendorDashboard } from '../pages/dashboard/VendorDashboard';
import { AdminDashboard } from '../pages/dashboard/AdminDashboard';
import { DeliveryDashboard } from '../pages/dashboard/DeliveryDashboard';

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/verify-otp" element={<VerifyOtpPage />} />
        </Route>

        {/* Protected Routes - Customer */}
        <Route element={<PrivateRoute allowRoles={['Customer']} />}>
          <Route path="/dashboard" element={<CustomerDashboard />} />
        </Route>

        {/* Protected Routes - Vendor */}
        <Route element={<PrivateRoute allowRoles={['VendorAdmin']} />}>
          <Route path="/vendor/dashboard" element={<VendorDashboard />} />
        </Route>

        {/* Protected Routes - Admin */}
        <Route element={<PrivateRoute allowRoles={['SuperAdmin']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Protected Routes - Delivery Agent */}
        <Route element={<PrivateRoute allowRoles={['DeliveryAgent']} />}>
          <Route path="/delivery/dashboard" element={<DeliveryDashboard />} />
        </Route>

        {/* Protected Routes - All Authenticated Users */}
        <Route element={<PrivateRoute />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};