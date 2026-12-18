import { Router } from 'express';
import {
  getAdminDashboardStats,
  getAllProjectsAdmin,
  getProjectByIdAdmin,
  createProject,
  updateProject,
  deleteProject,
  intelligentSkillMatchingAdmin,
  allocateProjectTeamAdmin,
  removeProjectTeamMemberAdmin,
  getWorkloadManagementAdmin,
  getCompanyReportsAdmin,
  getAllServicesAdmin,
  createService,
  updateService,
  deleteService,
  getAllTeamAdmin,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  getAllEnquiriesAdmin,
  updateEnquiryStatus,
  addEnquiryNote,
  exportEnquiriesCSV,
  getAllReviewsAdmin,
  moderateReview,
  deleteReview,
  getAllFAQsAdmin,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getAllBlogsAdmin,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  getSettingsAdmin,
  updateSettingsAdmin,
  getNotifications,
  markNotificationRead,
  getAuditLogs,
} from '../controllers/adminController.js';
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '../controllers/employeeController.js';
import {
  getJobPostingsAdmin,
  createJobPostingAdmin,
  updateJobPostingAdmin,
  deleteJobPostingAdmin,
  getJobApplicationsAdmin,
  updateJobApplicationStatusAdmin,
  addInterviewFeedbackAdmin,
  convertCandidateToOnboarding,
} from '../controllers/recruitmentController.js';
import {
  getOnboardingRecordsAdmin,
  updateChecklistTask,
  updateOnboardingDocument,
  finalizeOnboarding,
} from '../controllers/onboardingController.js';
import {
  getTemplatesAdmin,
  getIssuedDocumentsAdmin,
  issueDocumentAdmin,
  downloadDocumentPDF,
} from '../controllers/documentController.js';
import {
  getCertificatesAdmin,
  issueCertificateAdmin,
  updateCertificateAdmin,
  revokeCertificateAdmin,
  downloadCertificatePDF,
} from '../controllers/certificateController.js';
import {
  getTasks,
  createTask,
  updateTaskStatus,
  updateTaskDetails,
  addTaskComment,
  deleteTask,
} from '../controllers/projectTaskController.js';
import {
  getClients,
  createClient,
  updateClient,
  getClientPortalData,
} from '../controllers/clientController.js';
import {
  getInvoicesAdmin,
  createInvoiceAdmin,
  recordPaymentAdmin,
  downloadInvoicePDF,
  getQuotationsAdmin,
  createQuotationAdmin,
} from '../controllers/financeController.js';
import {
  getEmployeePortalData,
  getProjectManagerPortalData,
  checkInAttendance,
  checkOutAttendance,
  submitLeaveRequest,
  getAllLeavesAdmin,
  reviewLeaveRequestAdmin,
  getSupportTickets,
  createSupportTicket,
  replySupportTicket,
  updateSupportTicketStatus,
} from '../controllers/portalController.js';
import { getPlatformMetrics } from '../controllers/reportsController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { adminOrFounder, employeeAccess } from '../middleware/roleMiddleware.js';

const router = Router();

// Employee Portal Endpoints (accessible by authenticated employees, admins, founders)
router.get('/portal/employee', authenticate, employeeAccess, getEmployeePortalData);
router.get('/portal/manager', authenticate, getProjectManagerPortalData);
router.post('/portal/employee/check-in', authenticate, employeeAccess, checkInAttendance);
router.post('/portal/employee/check-out', authenticate, employeeAccess, checkOutAttendance);
router.post('/portal/employee/leave', authenticate, employeeAccess, submitLeaveRequest);

// All other admin management routes require authentication and admin or founder privilege
router.use(authenticate, adminOrFounder);

// Dashboard & Platform Metrics
router.get('/dashboard-stats', getAdminDashboardStats);
router.get('/platform-metrics', getPlatformMetrics);

// Employees
router.get('/employees', getEmployees);
router.get('/employees/:id', getEmployeeById);
router.post('/employees', createEmployee);
router.put('/employees/:id', updateEmployee);
router.delete('/employees/:id', deleteEmployee);

// Recruitment
router.get('/recruitment/jobs', getJobPostingsAdmin);
router.post('/recruitment/jobs', createJobPostingAdmin);
router.put('/recruitment/jobs/:id', updateJobPostingAdmin);
router.delete('/recruitment/jobs/:id', deleteJobPostingAdmin);
router.get('/recruitment/applications', getJobApplicationsAdmin);
router.patch('/recruitment/applications/:id/status', updateJobApplicationStatusAdmin);
router.post('/recruitment/applications/:id/feedback', addInterviewFeedbackAdmin);
router.post('/recruitment/convert-to-onboarding', convertCandidateToOnboarding);

// Onboarding
router.get('/onboarding', getOnboardingRecordsAdmin);
router.patch('/onboarding/:id/task', updateChecklistTask);
router.patch('/onboarding/:id/document', updateOnboardingDocument);
router.post('/onboarding/:id/finalize', finalizeOnboarding);

// Documents & Letters
router.get('/documents/templates', getTemplatesAdmin);
router.get('/documents', getIssuedDocumentsAdmin);
router.post('/documents/issue', issueDocumentAdmin);
router.get('/documents/:id/download', downloadDocumentPDF);

// Certificates
router.get('/certificates', getCertificatesAdmin);
router.post('/certificates', issueCertificateAdmin);
router.patch('/certificates/:id', updateCertificateAdmin);
router.get('/certificates/:certificateId/download', downloadCertificatePDF);
router.patch('/certificates/:id/revoke', revokeCertificateAdmin);

// Tasks & Milestones
router.get('/tasks', getTasks);
router.post('/tasks', createTask);
router.put('/tasks/:id', updateTaskDetails);
router.patch('/tasks/:id/status', updateTaskStatus);
router.post('/tasks/:id/comments', addTaskComment);
router.delete('/tasks/:id', deleteTask);

// Workload & Team Allocation
router.get('/workload', getWorkloadManagementAdmin);
router.get('/team-allocation/match', intelligentSkillMatchingAdmin);
router.post('/team-allocation/match', intelligentSkillMatchingAdmin);

// Reports & Company Analytics
router.get('/reports', getCompanyReportsAdmin);

// Clients
router.get('/clients', getClients);
router.post('/clients', createClient);
router.put('/clients/:id', updateClient);
router.get('/clients/portal-data', getClientPortalData);

// Finance & Invoices
router.get('/finance/invoices', getInvoicesAdmin);
router.post('/finance/invoices', createInvoiceAdmin);
router.post('/finance/invoices/:id/payments', recordPaymentAdmin);
router.get('/finance/invoices/:id/download', downloadInvoicePDF);
router.get('/finance/quotations', getQuotationsAdmin);
router.post('/finance/quotations', createQuotationAdmin);

// Operations: Attendance & Leaves
router.get('/leaves', getAllLeavesAdmin);
router.patch('/leaves/:id/review', reviewLeaveRequestAdmin);

// Support Tickets
router.get('/support/tickets', getSupportTickets);
router.post('/support/tickets', createSupportTicket);
router.post('/support/tickets/:id/reply', replySupportTicket);
router.patch('/support/tickets/:id/status', updateSupportTicketStatus);

// Projects
router.get('/projects', getAllProjectsAdmin);
router.get('/projects/:id', getProjectByIdAdmin);
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);
router.get('/projects/:projectId/skill-match', intelligentSkillMatchingAdmin);
router.post('/projects/:id/team', allocateProjectTeamAdmin);
router.delete('/projects/:id/team/:employeeId', removeProjectTeamMemberAdmin);

// Services
router.get('/services', getAllServicesAdmin);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

// Team Members
router.get('/team', getAllTeamAdmin);
router.post('/team', createTeamMember);
router.put('/team/:id', updateTeamMember);
router.delete('/team/:id', deleteTeamMember);

// Enquiries
router.get('/enquiries', getAllEnquiriesAdmin);
router.get('/enquiries/export', exportEnquiriesCSV);
router.patch('/enquiries/:id/status', updateEnquiryStatus);
router.post('/enquiries/:id/notes', addEnquiryNote);

// Reviews
router.get('/reviews', getAllReviewsAdmin);
router.patch('/reviews/:id/moderate', moderateReview);
router.delete('/reviews/:id', deleteReview);

// FAQs
router.get('/faqs', getAllFAQsAdmin);
router.post('/faqs', createFAQ);
router.put('/faqs/:id', updateFAQ);
router.delete('/faqs/:id', deleteFAQ);

// Blogs
router.get('/blogs', getAllBlogsAdmin);
router.post('/blogs', createBlogPost);
router.put('/blogs/:id', updateBlogPost);
router.delete('/blogs/:id', deleteBlogPost);

// Settings
router.get('/settings', getSettingsAdmin);
router.put('/settings', updateSettingsAdmin);

// Notifications
router.get('/notifications', getNotifications);
router.patch('/notifications/:id/read', markNotificationRead);

// Audit Logs
router.get('/audit-logs', getAuditLogs);

export default router;
