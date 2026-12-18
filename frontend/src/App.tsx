import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { FounderLayout } from './components/layout/FounderLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';

// Public Pages
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { PricingPage } from './pages/PricingPage';
import { ProcessPage } from './pages/ProcessPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Auth Pages
import { CentralizedLoginPage } from './pages/auth/CentralizedLoginPage';
import { FounderLoginPage } from './pages/auth/FounderLoginPage';
import { AdminLoginPage } from './pages/auth/AdminLoginPage';
import { EmployeeLoginPage } from './pages/auth/EmployeeLoginPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';

// Admin Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminEmployeesPage } from './pages/admin/AdminEmployeesPage';
import { AdminRecruitmentPage } from './pages/admin/AdminRecruitmentPage';
import { AdminOnboardingPage } from './pages/admin/AdminOnboardingPage';
import { AdminDocumentsPage } from './pages/admin/AdminDocumentsPage';
import { AdminCertificatesPage } from './pages/admin/AdminCertificatesPage';
import { AdminTasksPage } from './pages/admin/AdminTasksPage';
import { AdminClientsPage } from './pages/admin/AdminClientsPage';
import { AdminFinancePage } from './pages/admin/AdminFinancePage';
import { AdminLeavesPage } from './pages/admin/AdminLeavesPage';
import { AdminSupportTicketsPage } from './pages/admin/AdminSupportTicketsPage';
import { AdminServicesPage } from './pages/admin/AdminServicesPage';
import { AdminProjectsPage } from './pages/admin/AdminProjectsPage';
import { AdminProjectDetailPage } from './pages/admin/AdminProjectDetailPage';
import { AdminTeamAllocationPage } from './pages/admin/AdminTeamAllocationPage';
import { AdminWorkloadPage } from './pages/admin/AdminWorkloadPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminTeamPage } from './pages/admin/AdminTeamPage';
import { AdminReviewsPage } from './pages/admin/AdminReviewsPage';
import { AdminEnquiriesPage } from './pages/admin/AdminEnquiriesPage';
import { AdminContentPage } from './pages/admin/AdminContentPage';
import { AdminAuditLogsPage } from './pages/admin/AdminAuditLogsPage';

// Manager & Employee Layouts & Pages
import { ManagerLayout } from './components/layout/ManagerLayout';
import { ManagerDashboardPage } from './pages/manager/ManagerDashboardPage';
import { EmployeeLayout } from './components/layout/EmployeeLayout';
import { EmployeeDashboardPage } from './pages/employee/EmployeeDashboardPage';

// Portal Pages
import { EmployeePortalPage } from './pages/portal/EmployeePortalPage';

// Founder Pages
import { FounderDashboardPage } from './pages/founder/FounderDashboardPage';
import { FounderGovernancePage } from './pages/founder/FounderGovernancePage';
import { FounderBrandingPage } from './pages/founder/FounderBrandingPage';

// Scroll to top helper on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Route>

          {/* Centralized Authentication Route */}
          <Route path="/login" element={<CentralizedLoginPage />} />
          <Route path="/auth/login" element={<CentralizedLoginPage />} />

          {/* Direct Portals & Login Aliases */}
          <Route path="/employee-login" element={<CentralizedLoginPage />} />
          <Route path="/auth/employee-login" element={<CentralizedLoginPage />} />
          <Route path="/employee-portal" element={<Navigate to="/employee/dashboard" replace />} />
          <Route path="/portal/employee" element={<Navigate to="/employee/dashboard" replace />} />

          {/* Dedicated Unique URL for Administrative Command Center */}
          <Route path="/command-center" element={<CentralizedLoginPage />} />
          <Route path="/command-center/login" element={<CentralizedLoginPage />} />
          <Route path="/admin/login" element={<Navigate to="/login" replace />} />

          {/* Founder Executive Portal Access */}
          <Route path="/founder-access" element={<FounderLoginPage />} />
          <Route path="/founder/login" element={<FounderLoginPage />} />
          <Route path="/auth/founder-login" element={<FounderLoginPage />} />
          <Route path="/auth/admin-login" element={<CentralizedLoginPage />} />

          {/* Recovery & Passwords */}
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/auth/reset-password" element={<ResetPasswordPage />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="employees" element={<AdminEmployeesPage />} />
            <Route path="recruitment" element={<AdminRecruitmentPage />} />
            <Route path="onboarding" element={<AdminOnboardingPage />} />
            <Route path="documents" element={<AdminDocumentsPage />} />
            <Route path="certificates" element={<AdminCertificatesPage />} />
            <Route path="tasks" element={<AdminTasksPage />} />
            <Route path="clients" element={<AdminClientsPage />} />
            <Route path="finance" element={<AdminFinancePage />} />
            <Route path="leaves" element={<AdminLeavesPage />} />
            <Route path="support" element={<AdminSupportTicketsPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="projects/:id" element={<AdminProjectDetailPage />} />
            <Route path="team-allocation" element={<AdminTeamAllocationPage />} />
            <Route path="workload" element={<AdminWorkloadPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="reviews" element={<AdminReviewsPage />} />
            <Route path="enquiries" element={<AdminEnquiriesPage />} />
            <Route path="content" element={<AdminContentPage />} />
            <Route path="audit-logs" element={<AdminAuditLogsPage />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          {/* Protected Project Manager Portal Routes */}
          <Route
            path="/manager"
            element={
              <ProtectedRoute requiredRole="project_manager">
                <ManagerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/manager/dashboard" replace />} />
            <Route path="dashboard" element={<ManagerDashboardPage />} />
            <Route path="projects" element={<ManagerDashboardPage />} />
            <Route path="tasks" element={<ManagerDashboardPage />} />
            <Route path="team" element={<ManagerDashboardPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="*" element={<Navigate to="/manager/dashboard" replace />} />
          </Route>

          {/* Protected Employee & Intern Portal Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute requiredRole="employee">
                <EmployeeLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/employee/dashboard" replace />} />
            <Route path="dashboard" element={<EmployeeDashboardPage initialTab="dashboard" />} />
            <Route path="projects" element={<EmployeeDashboardPage initialTab="projects" />} />
            <Route path="tasks" element={<EmployeeDashboardPage initialTab="tasks" />} />
            <Route path="deadlines" element={<EmployeeDashboardPage initialTab="deadlines" />} />
            <Route path="documents" element={<EmployeeDashboardPage initialTab="documents" />} />
            <Route path="profile" element={<EmployeeDashboardPage initialTab="profile" />} />
            <Route path="*" element={<Navigate to="/employee/dashboard" replace />} />
          </Route>

          {/* Protected Founder Routes */}
          <Route
            path="/founder"
            element={
              <ProtectedRoute requiredRole="founder">
                <FounderLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/founder/dashboard" replace />} />
            <Route path="dashboard" element={<FounderDashboardPage />} />
            <Route path="governance" element={<FounderGovernancePage />} />
            <Route path="branding" element={<FounderBrandingPage />} />
            <Route path="*" element={<Navigate to="/founder/dashboard" replace />} />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
