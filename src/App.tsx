import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import RoleSelectionPage from './components/RoleSelectionPage';
import AuthPage from './components/AuthPage';
import AdminLoginPage from './components/AdminLoginPage';
import AdminDashboardPage from './components/AdminDashboardPage';
import AdminUserManagement from './components/AdminUserManagement';
import AdminApplicationsPage from './components/AdminApplicationsPage';
import DashboardPage from './components/DashboardPage';
import DocumentsPage from './components/DocumentsPage';
import HostelPage from './components/HostelPage';
import CourseRegistrationPage from './components/CourseRegistrationPage';
import PaymentsPage from './components/PaymentsPage';
import SchemesPage from './components/SchemesPage';
import CompliancePage from './components/CompliancePage';
import ProfileInsightsPage from './components/ProfileInsightsPage';
import SettingsPage from './components/SettingsPage';
import TransactionHistoryPage from './components/TransactionHistoryPage';
import OTPVerificationPage from './components/OTPVerificationPage';
import OnboardingCompletionPage from './components/OnboardingCompletionPage';
import LMSActivationPage from './components/LMSActivationPage';
import RoadmapPage from './components/RoadmapPage';
import NotificationsPage from './components/NotificationsPage';
import PredictiveInsightsPage from './components/PredictiveInsightsPage';
import ComplianceFormPage from './components/ComplianceFormPage';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const navigate = useNavigate();

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Routes>
        <Route path="/" element={<LandingPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLoginClick={() => navigate('/role-selection')} />} />
        <Route path="/role-selection" element={<RoleSelectionPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onBackToHome={() => navigate('/')} />} />
        <Route path="/landing" element={<LandingPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLoginClick={() => navigate('/role-selection')} />} />
        <Route path="/auth" element={<AuthPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onBackToHome={() => navigate('/role-selection')} onLoginSuccess={() => navigate('/verification')} />} />
        <Route path="/verification" element={<OTPVerificationPage isDarkMode={isDarkMode} onVerify={() => navigate('/dashboard')} onBack={() => navigate('/auth')} />} />
        <Route path="/dashboard" element={<DashboardPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/roadmap" element={<RoadmapPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/documents" element={<DocumentsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/hostel" element={<HostelPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/courses" element={<CourseRegistrationPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/payments" element={<PaymentsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/history" element={<TransactionHistoryPage isDarkMode={isDarkMode} onBack={() => navigate('/payments')} />} />
        <Route path="/schemes" element={<SchemesPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/compliance" element={<CompliancePage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} onComplete={() => navigate('/compliance-form')} />} />
        <Route path="/compliance-form" element={<ComplianceFormPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onBack={() => navigate('/compliance')} />} />
        <Route path="/profile" element={<ProfileInsightsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/predictive" element={<PredictiveInsightsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/lms" element={<LMSActivationPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/notifications" element={<NotificationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/settings" element={<SettingsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} onBack={() => navigate('/dashboard')} />} />
        <Route path="/completion" element={<OnboardingCompletionPage isDarkMode={isDarkMode} onDone={() => navigate('/dashboard')} />} />
        <Route path="/admin" element={<AdminLoginPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onBackToHome={() => navigate('/role-selection')} onLoginSuccess={() => navigate('/admin/dashboard')} />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/users" element={<AdminUserManagement isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/applications" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/documents" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/payments" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/courses" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/hostel" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/analytics" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/reports" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/notifications" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />
        <Route path="/admin/settings" element={<AdminApplicationsPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} onLogout={() => navigate('/')} />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;