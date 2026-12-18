import {
  User,
  ServiceItem,
  ProjectItem,
  EmployeeItem,
  TaskItem,
  TeamMemberItem,
  ReviewItem,
  EnquiryItem,
  FAQItem,
  BlogPostItem,
  CompanySettingsData,
  NotificationItem,
  AuditLogItem,
} from '../types';

const rawEnvUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export const API_BASE = rawEnvUrl
  ? rawEnvUrl.endsWith('/api/v1')
    ? rawEnvUrl
    : rawEnvUrl.endsWith('/api')
      ? `${rawEnvUrl}/v1`
      : `${rawEnvUrl}/api/v1`
  : '/api/v1';

export const getMediaUrl = (url?: string): string => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return rawEnvUrl ? `${rawEnvUrl}${cleanPath}` : cleanPath;
};

// Resilient fetch wrapper: detects network drop / cold starts and provides actionable feedback
const safeFetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  try {
    return await window.fetch(input, init);
  } catch (err: any) {
    const isNetworkError =
      err?.name === 'TypeError' ||
      err?.message?.includes('fetch') ||
      err?.message?.includes('NetworkError') ||
      err?.message?.includes('Failed to fetch');

    if (isNetworkError) {
      throw new Error(
        'Unable to connect to the server. The backend service may be waking up (Render free tier cold start) or temporarily unreachable. Please wait a few moments and try again.'
      );
    }
    throw err;
  }
};

const fetch = safeFetch;

const getAuthHeaders = () => {
  const token = localStorage.getItem('weengineers_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

async function handleResponse<T>(res: Response): Promise<T> {
  let data: any;
  try {
    data = await res.json();
  } catch {
    data = { message: `Request finished with HTTP ${res.status} (${res.statusText || 'Response Parse Error'})` };
  }
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status: ${res.status}`);
  }
  return data;
}

// PUBLIC API
export const api = {
  // Public
  getSettings: () => fetch(`${API_BASE}/public/settings`).then((r) => handleResponse<{ success: boolean; settings: CompanySettingsData }>(r)),
  getServices: () => fetch(`${API_BASE}/public/services`).then((r) => handleResponse<{ success: boolean; services: ServiceItem[] }>(r)),
  getServiceBySlug: (slug: string) => fetch(`${API_BASE}/public/services/${slug}`).then((r) => handleResponse<{ success: boolean; service: ServiceItem }>(r)),
  getProjects: (params?: { category?: string; search?: string; page?: number; featured?: boolean }) => {
    const q = new URLSearchParams();
    if (params?.category) q.append('category', params.category);
    if (params?.search) q.append('search', params.search);
    if (params?.page) q.append('page', String(params.page));
    if (params?.featured) q.append('featured', 'true');
    return fetch(`${API_BASE}/public/projects?${q.toString()}`).then((r) => handleResponse<{ success: boolean; projects: ProjectItem[]; total: number; totalPages: number }>(r));
  },
  getProjectBySlug: (slug: string) => fetch(`${API_BASE}/public/projects/${slug}`).then((r) => handleResponse<{ success: boolean; project: ProjectItem }>(r)),
  getTeam: () => fetch(`${API_BASE}/public/team`).then((r) => handleResponse<{ success: boolean; team: TeamMemberItem[] }>(r)),
  getReviews: () => fetch(`${API_BASE}/public/reviews`).then((r) => handleResponse<{ success: boolean; reviews: ReviewItem[]; averageRating: number; totalReviews: number }>(r)),
  submitReview: (data: { clientName: string; clientCompany?: string; clientRole?: string; rating: number; reviewText: string; projectId?: string }) =>
    fetch(`${API_BASE}/public/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; reviewId: string }>(r)),
  reportReview: (id: string, reason: string) =>
    fetch(`${API_BASE}/public/reviews/${id}/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  submitEnquiry: (data: {
    fullName: string;
    email: string;
    phone?: string;
    companyName?: string;
    service: string;
    budget?: string;
    timeline?: string;
    description: string;
    preferredContactMethod?: string;
  }) =>
    fetch(`${API_BASE}/public/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; referenceCode: string }>(r)),
  trackEnquiry: (referenceCode: string) =>
    fetch(`${API_BASE}/public/enquiries/track/${referenceCode}`).then((r) =>
      handleResponse<{
        success: boolean;
        enquiry: {
          referenceCode: string;
          clientName: string;
          service: string;
          status: string;
          submittedAt: string;
          timeline: { status: string; date: string }[];
        };
      }>(r)
    ),
  getBlogs: (params?: { category?: string; search?: string }) => {
    const q = new URLSearchParams();
    if (params?.category) q.append('category', params.category);
    if (params?.search) q.append('search', params.search);
    return fetch(`${API_BASE}/public/blog?${q.toString()}`).then((r) => handleResponse<{ success: boolean; blogs: BlogPostItem[] }>(r));
  },
  getBlogBySlug: (slug: string) => fetch(`${API_BASE}/public/blog/${slug}`).then((r) => handleResponse<{ success: boolean; blog: BlogPostItem }>(r)),
  getFAQs: (category?: string) => {
    const q = category ? `?category=${encodeURIComponent(category)}` : '';
    return fetch(`${API_BASE}/public/faqs${q}`).then((r) => handleResponse<{ success: boolean; faqs: FAQItem[] }>(r));
  },
  getStats: () => fetch(`${API_BASE}/public/stats`).then((r) => handleResponse<{ success: boolean; stats: { publishedProjects: number; verifiedReviews: number; totalServices: number; averageRating: number } }>(r)),

  // Authentication
  login: (credentials: { email: string; password: string; requiredRole?: string }) =>
    fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }).then((r) => handleResponse<{ success: boolean; message: string; token: string; user: User }>(r)),
  getMe: () =>
    fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; user: User }>(r)),
  logout: () =>
    fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    fetch(`${API_BASE}/auth/change-password`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  forgotPassword: (email: string) =>
    fetch(`${API_BASE}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).then((r) => handleResponse<{ success: boolean; message: string; devResetToken?: string }>(r)),
  resetPassword: (data: { token: string; newPassword: string }) =>
    fetch(`${API_BASE}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // Admin APIs
  getAdminDashboardStats: () =>
    fetch(`${API_BASE}/admin/dashboard-stats`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        stats: {
          projects: { total: number; published: number; draft: number; archived: number };
          enquiries: { total: number; new: number; byStatus: Record<string, number> };
          reviews: { pending: number };
          notifications: { unread: number };
          recentEnquiries: EnquiryItem[];
          recentProjects: ProjectItem[];
        };
      }>(r)
    ),
  getAdminProjects: (params?: { status?: string; category?: string; search?: string }) => {
    const q = new URLSearchParams();
    if (params?.status) q.append('status', params.status);
    if (params?.category) q.append('category', params.category);
    if (params?.search) q.append('search', params.search);
    return fetch(`${API_BASE}/admin/projects?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; projects: ProjectItem[] }>(r)
    );
  },
  getProjectById: (id: string) =>
    fetch(`${API_BASE}/admin/projects/${id}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        project: ProjectItem;
        metrics: {
          totalTasks: number;
          completedTasks: number;
          pendingTasks: number;
          overdueTasks: number;
          progress: number;
        };
        tasks: TaskItem[];
      }>(r)
    ),
  createProject: (data: Partial<ProjectItem>) =>
    fetch(`${API_BASE}/admin/projects`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; project: ProjectItem }>(r)),
  updateProject: (id: string, data: Partial<ProjectItem>) =>
    fetch(`${API_BASE}/admin/projects/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; project: ProjectItem }>(r)),
  deleteProject: (id: string) =>
    fetch(`${API_BASE}/admin/projects/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  intelligentSkillMatch: (projectId?: string, skills?: string[]) => {
    const q = new URLSearchParams();
    if (skills && skills.length > 0) q.append('skills', skills.join(','));
    const url = projectId
      ? `${API_BASE}/admin/projects/${projectId}/skill-match?${q.toString()}`
      : `${API_BASE}/admin/team-allocation/match?${q.toString()}`;
    return fetch(url, {
      method: 'GET',
      headers: getAuthHeaders(),
    }).then((r) =>
      handleResponse<{
        success: boolean;
        requiredSkills: string[];
        recommendations: Array<{
          _id: string;
          employeeId: string;
          fullName: string;
          photoUrl?: string;
          department: string;
          designation: string;
          experienceLevel: string;
          skills: string[];
          matchingSkills: string[];
          matchPercentage: number;
          assignedProjectsCount: number;
          activeTasksCount: number;
          workloadPercentage: number;
          availability: string;
        }>;
      }>(r)
    );
  },
  allocateProjectTeam: (
    projectId: string,
    data: { employeeId: string; role: string; responsibilities?: string; allocationPercentage?: number }
  ) =>
    fetch(`${API_BASE}/admin/projects/${projectId}/team`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; project: ProjectItem }>(r)),
  removeProjectTeamMember: (projectId: string, employeeId: string) =>
    fetch(`${API_BASE}/admin/projects/${projectId}/team/${employeeId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string; project: ProjectItem }>(r)),
  getWorkload: () =>
    fetch(`${API_BASE}/admin/workload`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        count: number;
        workload: Array<{
          _id: string;
          employeeId: string;
          fullName: string;
          photoUrl?: string;
          department: string;
          designation: string;
          experienceLevel: string;
          skills: string[];
          activeProjectsCount: number;
          assignedProjects: any[];
          activeTasksCount: number;
          completedTasksCount: number;
          totalTasksCount: number;
          workloadPercentage: number;
          indicator: 'green' | 'yellow' | 'red';
          availability: string;
        }>;
      }>(r)
    ),
  getCompanyReports: () =>
    fetch(`${API_BASE}/admin/reports`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        summary: {
          totalProjects: number;
          completedProjects: number;
          inProgressProjects: number;
          delayedProjectsCount: number;
          totalEmployees: number;
          totalTasks: number;
          completedTasks: number;
          pendingTasks: number;
          completionRate: number;
        };
        delayedProjects: ProjectItem[];
        projects: ProjectItem[];
        employees: EmployeeItem[];
      }>(r)
    ),
  getManagerPortalData: () =>
    fetch(`${API_BASE}/admin/portal/manager`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        manager: { id: string; name: string; email: string; role: string };
        projects: ProjectItem[];
        tasks: TaskItem[];
        teamMembers: Array<{
          name: string;
          email: string;
          role: string;
          employeeId?: string;
          projectTitles: string[];
        }>;
        availableEmployees: EmployeeItem[];
        metrics: {
          totalProjects: number;
          totalTasks: number;
          completedTasks: number;
          pendingTasks: number;
          activeTasks: number;
          velocityRate: number;
        };
      }>(r)
    ),

  // Admin Services
  getAdminServices: () =>
    fetch(`${API_BASE}/admin/services`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; services: ServiceItem[] }>(r)
    ),
  createService: (data: Partial<ServiceItem>) =>
    fetch(`${API_BASE}/admin/services`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; service: ServiceItem }>(r)),
  updateService: (id: string, data: Partial<ServiceItem>) =>
    fetch(`${API_BASE}/admin/services/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; service: ServiceItem }>(r)),
  deleteService: (id: string) =>
    fetch(`${API_BASE}/admin/services/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // Admin Team
  getAdminTeam: () =>
    fetch(`${API_BASE}/admin/team`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; team: TeamMemberItem[] }>(r)
    ),
  createTeamMember: (data: Partial<TeamMemberItem>) =>
    fetch(`${API_BASE}/admin/team`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; member: TeamMemberItem }>(r)),
  updateTeamMember: (id: string, data: Partial<TeamMemberItem>) =>
    fetch(`${API_BASE}/admin/team/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; member: TeamMemberItem }>(r)),
  deleteTeamMember: (id: string) =>
    fetch(`${API_BASE}/admin/team/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // Admin Enquiries
  getAdminEnquiries: (params?: { status?: string; search?: string; page?: number }) => {
    const q = new URLSearchParams();
    if (params?.status) q.append('status', params.status);
    if (params?.search) q.append('search', params.search);
    if (params?.page) q.append('page', String(params.page));
    return fetch(`${API_BASE}/admin/enquiries?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; enquiries: EnquiryItem[]; total: number; totalPages: number }>(r)
    );
  },
  updateEnquiryStatus: (id: string, status: string, note?: string) =>
    fetch(`${API_BASE}/admin/enquiries/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, note }),
    }).then((r) => handleResponse<{ success: boolean; message: string; enquiry: EnquiryItem }>(r)),
  addEnquiryNote: (id: string, note: string) =>
    fetch(`${API_BASE}/admin/enquiries/${id}/notes`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ note }),
    }).then((r) => handleResponse<{ success: boolean; message: string; enquiry: EnquiryItem }>(r)),

  // Admin Reviews
  getAdminReviews: () =>
    fetch(`${API_BASE}/admin/reviews`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; reviews: ReviewItem[] }>(r)
    ),
  moderateReview: (id: string, status: 'approved' | 'rejected', note?: string, isVerified?: boolean) =>
    fetch(`${API_BASE}/admin/reviews/${id}/moderate`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, note, isVerified }),
    }).then((r) => handleResponse<{ success: boolean; message: string; review: ReviewItem }>(r)),
  deleteReview: (id: string) =>
    fetch(`${API_BASE}/admin/reviews/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // Admin FAQs & Blogs
  getAdminFAQs: () =>
    fetch(`${API_BASE}/admin/faqs`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; faqs: FAQItem[] }>(r)
    ),
  createFAQ: (data: Partial<FAQItem>) =>
    fetch(`${API_BASE}/admin/faqs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; faq: FAQItem }>(r)),
  updateFAQ: (id: string, data: Partial<FAQItem>) =>
    fetch(`${API_BASE}/admin/faqs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; faq: FAQItem }>(r)),
  deleteFAQ: (id: string) =>
    fetch(`${API_BASE}/admin/faqs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  getAdminBlogs: () =>
    fetch(`${API_BASE}/admin/blogs`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; blogs: BlogPostItem[] }>(r)
    ),
  createBlogPost: (data: Partial<BlogPostItem>) =>
    fetch(`${API_BASE}/admin/blogs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; blog: BlogPostItem }>(r)),
  updateBlogPost: (id: string, data: Partial<BlogPostItem>) =>
    fetch(`${API_BASE}/admin/blogs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; blog: BlogPostItem }>(r)),
  deleteBlogPost: (id: string) =>
    fetch(`${API_BASE}/admin/blogs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // Admin Settings
  getAdminSettings: () =>
    fetch(`${API_BASE}/admin/settings`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; settings: CompanySettingsData }>(r)
    ),
  updateAdminSettings: (data: Partial<CompanySettingsData>) =>
    fetch(`${API_BASE}/admin/settings`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; settings: CompanySettingsData }>(r)),

  // Notifications
  getNotifications: () =>
    fetch(`${API_BASE}/admin/notifications`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; unreadCount: number; notifications: NotificationItem[] }>(r)
    ),
  markNotificationRead: (id: string) =>
    fetch(`${API_BASE}/admin/notifications/${id}/read`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // Audit Logs
  getAuditLogs: (params?: { module?: string; action?: string; search?: string; page?: number }) => {
    const q = new URLSearchParams();
    if (params?.module) q.append('module', params.module);
    if (params?.action) q.append('action', params.action);
    if (params?.search) q.append('search', params.search);
    if (params?.page) q.append('page', String(params.page));
    return fetch(`${API_BASE}/admin/audit-logs?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; logs: AuditLogItem[]; total: number; totalPages: number }>(r)
    );
  },

  // FOUNDER-EXCLUSIVE APIS
  getFounderOverview: () =>
    fetch(`${API_BASE}/founder/overview`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        executive: {
          totalProjects: number;
          publishedProjects: number;
          draftProjects: number;
          totalEnquiries: number;
          newEnquiries: number;
          conversionRate: number;
          totalAdmins: number;
          approvedReviews: number;
          averageRating: number;
          servicePopularity: { name: string; count: number }[];
          monthlyTrends: { name: string; enquiries: number }[];
          recentAuditLogs: AuditLogItem[];
          recentEnquiries: EnquiryItem[];
        };
      }>(r)
    ),
  getAdministrators: () =>
    fetch(`${API_BASE}/founder/administrators`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; admins: User[] }>(r)
    ),
  createAdministrator: (data: { name: string; email: string; password: string; phone?: string; permissions?: string[] }) =>
    fetch(`${API_BASE}/founder/administrators`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; admin: User }>(r)),
  toggleAdminStatus: (id: string, status: 'active' | 'inactive') =>
    fetch(`${API_BASE}/founder/administrators/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  deleteAdministrator: (id: string) =>
    fetch(`${API_BASE}/founder/administrators/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  getSystemHealth: () =>
    fetch(`${API_BASE}/founder/system-health`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        settings: CompanySettingsData;
        systemHealth: {
          databaseStatus: string;
          uptimeSeconds: number;
          memoryUsageMb: number;
          nodeVersion: string;
          environment: string;
          serverTime: string;
        };
      }>(r)
    ),
  updateCompanyBranding: (data: Partial<CompanySettingsData>) =>
    fetch(`${API_BASE}/founder/company-branding`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; settings: CompanySettingsData }>(r)),

  // File Upload
  uploadMedia: async (file: File): Promise<{ success: boolean; url: string; filename: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('weengineers_token');

    const res = await fetch(`${API_BASE}/uploads`, {
      method: 'POST',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });
    return handleResponse(res);
  },

  // ==========================================
  // PUBLIC CAREERS & RECRUITMENT
  // ==========================================
  getPublicJobs: () =>
    fetch(`${API_BASE}/public/jobs`).then((r) => handleResponse<{ success: boolean; jobs: any[] }>(r)),
  getPublicJobBySlug: (slug: string) =>
    fetch(`${API_BASE}/public/jobs/${slug}`).then((r) => handleResponse<{ success: boolean; job: any }>(r)),
  submitJobApplication: (data: any) =>
    fetch(`${API_BASE}/public/jobs/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; applicationId: string }>(r)),
  applyForJob: (data: any) =>
    fetch(`${API_BASE}/public/jobs/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; applicationId: string }>(r)),

  // ==========================================
  // PUBLIC CERTIFICATE VERIFICATION
  // ==========================================
  verifyCertificate: (certificateId: string) =>
    fetch(`${API_BASE}/public/verify-certificate/${certificateId}`).then((r) =>
      handleResponse<{
        success: boolean;
        valid: boolean;
        message?: string;
        certificate?: any;
      }>(r)
    ),
  getCertificatePdfDownloadUrl: (certificateId: string) =>
    `${API_BASE}/public/verify-certificate/${certificateId}/pdf`,

  // ==========================================
  // PLATFORM METRICS & DASHBOARD
  // ==========================================
  getPlatformMetrics: () =>
    fetch(`${API_BASE}/admin/platform-metrics`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; metrics: any }>(r)
    ),

  // ==========================================
  // EMPLOYEE MANAGEMENT
  // ==========================================
  getEmployees: (params?: { department?: string; status?: string; employmentType?: string; search?: string; page?: number }) => {
    const q = new URLSearchParams();
    if (params?.department) q.append('department', params.department);
    if (params?.status) q.append('status', params.status);
    if (params?.employmentType) q.append('employmentType', params.employmentType);
    if (params?.search) q.append('search', params.search);
    if (params?.page) q.append('page', String(params.page));
    return fetch(`${API_BASE}/admin/employees?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; employees: any[]; total: number; totalPages: number; departments: any[] }>(r)
    );
  },
  getEmployeeById: (id: string) =>
    fetch(`${API_BASE}/admin/employees/${id}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; employee: any }>(r)
    ),
  createEmployee: (data: any) =>
    fetch(`${API_BASE}/admin/employees`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; employee: any }>(r)),
  updateEmployee: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/employees/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; employee: any }>(r)),
  deleteEmployee: (id: string) =>
    fetch(`${API_BASE}/admin/employees/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // ==========================================
  // RECRUITMENT & ONBOARDING
  // ==========================================
  getJobPostingsAdmin: () =>
    fetch(`${API_BASE}/admin/recruitment/jobs`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; jobs: any[] }>(r)
    ),
  createJobPostingAdmin: (data: any) =>
    fetch(`${API_BASE}/admin/recruitment/jobs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; job: any }>(r)),
  updateJobPostingAdmin: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/recruitment/jobs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; job: any }>(r)),
  deleteJobPostingAdmin: (id: string) =>
    fetch(`${API_BASE}/admin/recruitment/jobs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),
  getJobApplicationsAdmin: (params?: { status?: string; search?: string }) => {
    const q = new URLSearchParams();
    if (params?.status) q.append('status', params.status);
    if (params?.search) q.append('search', params.search);
    return fetch(`${API_BASE}/admin/recruitment/applications?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; applications: any[] }>(r)
    );
  },
  updateJobApplicationStatus: (id: string, status: string) =>
    fetch(`${API_BASE}/admin/recruitment/applications/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    }).then((r) => handleResponse<{ success: boolean; message: string; application: any }>(r)),
  addInterviewFeedback: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/recruitment/applications/${id}/feedback`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; application: any }>(r)),
  convertCandidateToOnboarding: (data: any) =>
    fetch(`${API_BASE}/admin/recruitment/convert-to-onboarding`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; onboarding: any }>(r)),

  getOnboardingRecordsAdmin: () =>
    fetch(`${API_BASE}/admin/onboarding`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; records: any[] }>(r)
    ),
  updateOnboardingTask: (id: string, taskId: string, completed: boolean, notes?: string) =>
    fetch(`${API_BASE}/admin/onboarding/${id}/task`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ taskId, completed, notes }),
    }).then((r) => handleResponse<{ success: boolean; message: string; record: any }>(r)),
  finalizeOnboarding: (id: string) =>
    fetch(`${API_BASE}/admin/onboarding/${id}/finalize`, {
      method: 'POST',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string; employee: any }>(r)),

  // ==========================================
  // DOCUMENTS & LETTERS
  // ==========================================
  getDocumentTemplates: () =>
    fetch(`${API_BASE}/admin/documents/templates`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; templates: any[] }>(r)
    ),
  getIssuedDocuments: (params?: { type?: string; status?: string; employeeId?: string }) => {
    const q = new URLSearchParams();
    if (params?.type) q.append('type', params.type);
    if (params?.status) q.append('status', params.status);
    if (params?.employeeId) q.append('employeeId', params.employeeId);
    return fetch(`${API_BASE}/admin/documents?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; documents: any[] }>(r)
    );
  },
  issueDocument: (data: any) =>
    fetch(`${API_BASE}/admin/documents/issue`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; document: any }>(r)),
  getDocumentDownloadUrl: (id: string) => `${API_BASE}/admin/documents/${id}/download`,

  // ==========================================
  // CERTIFICATES
  // ==========================================
  getCertificatesAdmin: (params?: { search?: string; type?: string; status?: string }) => {
    const q = new URLSearchParams();
    if (params?.search) q.append('search', params.search);
    if (params?.type) q.append('type', params.type);
    if (params?.status) q.append('status', params.status);
    return fetch(`${API_BASE}/admin/certificates?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; certificates: any[] }>(r)
    );
  },
  issueCertificate: (data: any) =>
    fetch(`${API_BASE}/admin/certificates`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; certificate: any }>(r)),
  updateCertificate: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/certificates/${id}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; certificate: any }>(r)),
  revokeCertificate: (id: string, reason: string) =>
    fetch(`${API_BASE}/admin/certificates/${id}/revoke`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ reason }),
    }).then((r) => handleResponse<{ success: boolean; message: string; certificate: any }>(r)),

  // ==========================================
  // TASKS & KANBAN
  // ==========================================
  getTasks: (params?: { projectId?: string; status?: string; priority?: string; assignedEmployeeId?: string }) => {
    const q = new URLSearchParams();
    if (params?.projectId) q.append('projectId', params.projectId);
    if (params?.status) q.append('status', params.status);
    if (params?.priority) q.append('priority', params.priority);
    if (params?.assignedEmployeeId) q.append('assignedEmployeeId', params.assignedEmployeeId);
    return fetch(`${API_BASE}/admin/tasks?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; tasks: any[] }>(r)
    );
  },
  createTask: (data: any) =>
    fetch(`${API_BASE}/admin/tasks`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; task: any }>(r)),
  updateTaskStatus: (id: string, status: string) =>
    fetch(`${API_BASE}/admin/tasks/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    }).then((r) => handleResponse<{ success: boolean; message: string; task: any }>(r)),
  updateTask: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/tasks/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; task: any }>(r)),
  addTaskComment: (id: string, message: string) =>
    fetch(`${API_BASE}/admin/tasks/${id}/comments`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ message }),
    }).then((r) => handleResponse<{ success: boolean; message: string; task: any }>(r)),
  deleteTask: (id: string) =>
    fetch(`${API_BASE}/admin/tasks/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }).then((r) => handleResponse<{ success: boolean; message: string }>(r)),

  // ==========================================
  // CLIENTS & CLIENT PORTAL
  // ==========================================
  getClients: (params?: { search?: string; status?: string }) => {
    const q = new URLSearchParams();
    if (params?.search) q.append('search', params.search);
    if (params?.status) q.append('status', params.status);
    return fetch(`${API_BASE}/admin/clients?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; clients: any[] }>(r)
    );
  },
  createClient: (data: any) =>
    fetch(`${API_BASE}/admin/clients`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; client: any }>(r)),
  updateClient: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/clients/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; client: any }>(r)),
  getClientPortalData: () =>
    fetch(`${API_BASE}/admin/clients/portal-data`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        client: any;
        projects: any[];
        invoices: any[];
        tickets: any[];
        totalOutstanding: number;
      }>(r)
    ),

  // ==========================================
  // FINANCE, INVOICES & QUOTATIONS
  // ==========================================
  getInvoicesAdmin: (params?: { status?: string; search?: string }) => {
    const q = new URLSearchParams();
    if (params?.status) q.append('status', params.status);
    if (params?.search) q.append('search', params.search);
    return fetch(`${API_BASE}/admin/finance/invoices?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; invoices: any[]; metrics: any }>(r)
    );
  },
  createInvoiceAdmin: (data: any) =>
    fetch(`${API_BASE}/admin/finance/invoices`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; invoice: any }>(r)),
  recordInvoicePayment: (id: string, data: any) =>
    fetch(`${API_BASE}/admin/finance/invoices/${id}/payments`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; invoice: any }>(r)),
  getInvoicePdfDownloadUrl: (id: string) => `${API_BASE}/admin/finance/invoices/${id}/download`,

  getQuotationsAdmin: () =>
    fetch(`${API_BASE}/admin/finance/quotations`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; quotations: any[] }>(r)
    ),
  createQuotationAdmin: (data: any) =>
    fetch(`${API_BASE}/admin/finance/quotations`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; quotation: any }>(r)),

  // ==========================================
  // EMPLOYEE SELF-SERVICE PORTAL & LEAVES
  // ==========================================
  getEmployeePortalData: () =>
    fetch(`${API_BASE}/admin/portal/employee`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{
        success: boolean;
        employee: any;
        tasks: any[];
        leaves: any[];
        attendanceToday: any;
        documents: any[];
        certificates: any[];
      }>(r)
    ),
  checkInAttendance: (data: any) =>
    fetch(`${API_BASE}/admin/portal/employee/check-in`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; record: any }>(r)),
  employeeCheckIn: (data: any) =>
    fetch(`${API_BASE}/admin/portal/employee/check-in`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; record: any }>(r)),
  checkOutAttendance: (data: any) =>
    fetch(`${API_BASE}/admin/portal/employee/check-out`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; record: any }>(r)),
  employeeCheckOut: (data: any) =>
    fetch(`${API_BASE}/admin/portal/employee/check-out`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; record: any }>(r)),
  submitLeaveRequest: (data: any) =>
    fetch(`${API_BASE}/admin/portal/employee/leave`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; leave: any }>(r)),
  submitEmployeeLeave: (data: any) =>
    fetch(`${API_BASE}/admin/portal/employee/leave`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; leave: any }>(r)),
  getCertificateDownloadUrl: (certificateId: string) => `${API_BASE}/public/verify-certificate/${certificateId}/pdf`,
  getAllLeavesAdmin: () =>
    fetch(`${API_BASE}/admin/leaves`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; leaves: any[] }>(r)
    ),
  reviewLeaveRequest: (id: string, status: string, approverComment?: string) =>
    fetch(`${API_BASE}/admin/leaves/${id}/review`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, approverComment }),
    }).then((r) => handleResponse<{ success: boolean; message: string; leave: any }>(r)),

  // ==========================================
  // SUPPORT TICKETS
  // ==========================================
  getSupportTickets: (params?: { status?: string; priority?: string }) => {
    const q = new URLSearchParams();
    if (params?.status) q.append('status', params.status);
    if (params?.priority) q.append('priority', params.priority);
    return fetch(`${API_BASE}/admin/support/tickets?${q.toString()}`, { headers: getAuthHeaders() }).then((r) =>
      handleResponse<{ success: boolean; tickets: any[] }>(r)
    );
  },
  createSupportTicket: (data: any) =>
    fetch(`${API_BASE}/admin/support/tickets`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }).then((r) => handleResponse<{ success: boolean; message: string; ticket: any }>(r)),
  replySupportTicket: (id: string, message: string) =>
    fetch(`${API_BASE}/admin/support/tickets/${id}/reply`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ message }),
    }).then((r) => handleResponse<{ success: boolean; message: string; ticket: any }>(r)),
  updateSupportTicketStatus: (id: string, status: string, resolutionNotes?: string) =>
    fetch(`${API_BASE}/admin/support/tickets/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, resolutionNotes }),
    }).then((r) => handleResponse<{ success: boolean; message: string; ticket: any }>(r)),
};
