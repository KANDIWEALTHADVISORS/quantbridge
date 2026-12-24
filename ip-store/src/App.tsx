import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/components/ui/Toast';
import { HomePage } from '@/pages/HomePage';
import { SebiRulePage } from '@/pages/SebiRulePage';
import { ComparePage } from '@/pages/ComparePage';
import { ReliabilityPage } from '@/pages/ReliabilityPage';
import { PricingPage } from '@/pages/PricingPage';
import { BrokersPage } from '@/pages/BrokersPage';
import { BrokerDetailPage } from '@/pages/BrokerDetailPage';
import { SetupGuidesPage } from '@/pages/SetupGuidesPage';
import { HelpPage } from '@/pages/HelpPage';
import { GetIpPage } from '@/pages/GetIpPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import {
  AboutPage,
  CheckMyIpPage,
  ContactPage,
  Ipv6GuidePage,
  ReferralPage,
  StatusPage,
} from '@/pages/SupportingPages';
import {
  AcceptableUsePage,
  PrivacyPage,
  TermsPage,
} from '@/pages/LegalPages';
import { NotFoundPage } from '@/pages/NotFoundPage';

/**
 * Client-side SPA routes. Parameterised routes are data-driven:
 *   /brokers/:brokerId          broker detail, from the broker catalogue
 *   /setup-guides/:brokerId     that broker's registration steps
 *   /pricing/:term              1 | 3 | 6 | 12 months, shareable
 *   /get-ip/:protocol           ipv4 | ipv6, shareable
 * Unknown params render the 404 route, so no URL dead-ends.
 */
export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AuthProvider>
          <ToastProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/sebi-static-ip-rule" element={<SebiRulePage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/reliability-and-security" element={<ReliabilityPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/pricing/:term" element={<PricingPage />} />
              <Route path="/brokers" element={<BrokersPage />} />
              <Route path="/brokers/:brokerId" element={<BrokerDetailPage />} />
              <Route path="/setup-guides" element={<SetupGuidesPage />} />
              <Route path="/setup-guides/:brokerId" element={<SetupGuidesPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/get-ip" element={<GetIpPage />} />
              <Route path="/get-ip/:protocol" element={<GetIpPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/check-my-ip" element={<CheckMyIpPage />} />
              <Route path="/ipv6-guide" element={<Ipv6GuidePage />} />
              <Route path="/business-accounts" element={<Navigate to="/pricing#estimator" replace />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/referral" element={<ReferralPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/refunds" element={<Navigate to="/terms#clause-15" replace />} />
              <Route path="/acceptable-use" element={<AcceptableUsePage />} />
              <Route path="/grace-and-suspension" element={<Navigate to="/terms#clause-11" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
