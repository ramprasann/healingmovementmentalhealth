import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { MobileShell } from './components/ui/MobileShell';
import {
  SplashScreen,
  WelcomeScreen,
  LoginScreen,
  RegisterScreen,
  ForgotPasswordScreen,
} from './pages/AuthScreens';
import { HomeScreen } from './pages/HomeScreen';
import { NotificationsScreen } from './pages/NotificationsScreen';
import { BillingScreen } from './pages/BillingScreen';
import { SessionsScreen, AppointmentDetailScreen } from './pages/SessionsScreen';
import { ServiceDetailScreen, ProviderProfileScreen } from './pages/ServiceDetailScreen';
import { BookAppointmentScreen } from './pages/BookAppointmentScreen';
import { WorkshopRegisterScreen } from './pages/WorkshopRegisterScreen';
import { CareScreen } from './pages/CareScreen';
import { FormFillScreen } from './pages/FormFillScreen';
import { InsuranceScreen } from './pages/InsuranceScreen';
import { WellnessScreen } from './pages/WellnessScreen';
import { ProfileScreen } from './pages/ProfileScreen';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useApp();
  if (!isAuthenticated) {
    return <Navigate to="/auth/splash" replace />;
  }
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <MobileShell>
      <Routes>
        {/* Auth */}
        <Route path="/auth/splash" element={<SplashScreen />} />
        <Route path="/auth/welcome" element={<WelcomeScreen />} />
        <Route path="/auth/login" element={<LoginScreen />} />
        <Route path="/auth/register" element={<RegisterScreen />} />
        <Route path="/auth/forgot" element={<ForgotPasswordScreen />} />

        {/* Protected App */}
        <Route path="/" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><NotificationsScreen /></ProtectedRoute>} />
        <Route path="/billing" element={<ProtectedRoute><BillingScreen /></ProtectedRoute>} />
        <Route path="/sessions" element={<ProtectedRoute><SessionsScreen /></ProtectedRoute>} />
        <Route path="/sessions/:id" element={<ProtectedRoute><AppointmentDetailScreen /></ProtectedRoute>} />
        <Route path="/services/:id" element={<ProtectedRoute><ServiceDetailScreen /></ProtectedRoute>} />
        <Route path="/provider" element={<ProtectedRoute><ProviderProfileScreen /></ProtectedRoute>} />
        <Route path="/book" element={<ProtectedRoute><BookAppointmentScreen /></ProtectedRoute>} />
        <Route path="/workshop-register" element={<ProtectedRoute><WorkshopRegisterScreen /></ProtectedRoute>} />
        <Route path="/care" element={<ProtectedRoute><CareScreen /></ProtectedRoute>} />
        <Route path="/forms/fill/:id" element={<ProtectedRoute><FormFillScreen /></ProtectedRoute>} />
        <Route path="/insurance" element={<ProtectedRoute><InsuranceScreen /></ProtectedRoute>} />
        <Route path="/wellness" element={<ProtectedRoute><WellnessScreen /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfileScreen /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MobileShell>
  );
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
