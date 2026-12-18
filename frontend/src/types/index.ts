export type UserRole =
  | 'founder'
  | 'super_admin'
  | 'admin'
  | 'hr_admin'
  | 'project_manager'
  | 'finance_admin'
  | 'content_manager'
  | 'employee'
  | 'intern'
  | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  permissions?: string[];
  createdAt?: string;
}

export interface DepartmentItem {
  _id: string;
  name: string;
  code: string;
  description?: string;
  headOfDepartment?: string;
  isActive: boolean;
}

export interface EmployeeItem {
  _id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  fullName: string;
  officialEmail: string;
  personalEmail?: string;
  phone: string;
  department: string;
  designation: string;
  reportingManager?: string;
  joiningDate: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Intern';
  experienceLevel?: 'Junior' | 'Mid' | 'Senior' | 'Lead' | 'Intern';
  availability?: 'Available' | 'Allocated' | 'Overloaded' | 'On Leave';
  assignedProjects?: any[];
  status: 'Active' | 'On Probation' | 'Notice Period' | 'Resigned' | 'Terminated' | 'Archived';
  workLocation: 'Onsite' | 'Remote' | 'Hybrid';
  skills: string[];
  idCardIssued: boolean;
  hasPortalAccess?: boolean;
  portalUserRole?: string;
  createdAt: string;
}

export interface JobPostingItem {
  _id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship';
  experienceLevel: 'Entry-Level' | 'Mid-Level' | 'Senior' | 'Lead' | 'Intern';
  overview: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  salaryRange?: string;
  deadline?: string;
  status: 'Active' | 'Draft' | 'Closed';
  createdAt: string;
}

export interface JobApplicationItem {
  _id: string;
  applicationId: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  resumeUrl: string;
  portfolioUrl?: string;
  coverLetter?: string;
  status: 'Applied' | 'Screening' | 'Shortlisted' | 'Interview' | 'Selected' | 'Rejected' | 'Withdrawn';
  interviewNotes?: {
    interviewer: string;
    round: string;
    date: string;
    feedback: string;
    rating?: number;
  }[];
  createdAt: string;
}

export interface OnboardingItem {
  _id: string;
  onboardingId: string;
  candidateName: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  reportingManager?: string;
  mentorName?: string;
  checklist: {
    id: string;
    task: string;
    completed: boolean;
    completedAt?: string;
    notes?: string;
  }[];
  documents: {
    name: string;
    status: 'Pending' | 'Submitted' | 'Verified' | 'Rejected';
    fileUrl?: string;
    notes?: string;
  }[];
  status: 'Initiated' | 'In Progress' | 'Completed' | 'Cancelled';
  employeeId?: string;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface DocumentTemplateItem {
  _id: string;
  title: string;
  type: string;
  description?: string;
  bodyTemplate: string;
  defaultSignatoryName: string;
  defaultSignatoryDesignation: string;
  placeholders: string[];
  isActive: boolean;
}

export interface EmployeeDocumentItem {
  _id: string;
  documentNumber: string;
  title: string;
  type: string;
  employeeId?: string;
  recipientName: string;
  recipientEmail: string;
  renderedContent: string;
  signatoryName: string;
  signatoryDesignation: string;
  issueDate: string;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Issued' | 'Revoked';
  approvedBy?: string;
  createdAt: string;
}

export interface CertificateItem {
  _id: string;
  certificateId: string;
  recipientName: string;
  recipientEmail: string;
  type: 'Internship Completion' | 'Project Completion' | 'Appreciation' | 'Excellence';
  internshipOrProjectTitle: string;
  role: string;
  startDate?: string;
  completionDate: string;
  issueDate: string;
  authorizedSignatory: string;
  authorizedDesignation: string;
  status: 'valid' | 'revoked';
  revocationReason?: string;
  verificationUrl: string;
  qrCodeDataUrl?: string;
}

export interface CertificateVerificationResult {
  success: boolean;
  valid: boolean;
  message?: string;
  certificate?: {
    certificateId: string;
    recipientName: string;
    type: string;
    internshipOrProjectTitle: string;
    role: string;
    startDate?: string;
    completionDate: string;
    issueDate: string;
    status: string;
    revocationReason?: string;
    issuingOrganization: string;
    authorizedSignatory: string;
    authorizedDesignation: string;
  };
}

export interface TaskItem {
  _id: string;
  taskId: string;
  projectId?: string;
  projectTitle: string;
  title: string;
  description: string;
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  assignedEmployeeEmail?: string;
  status: 'To Do' | 'In Progress' | 'In Review' | 'Under Review' | 'Pending' | 'Completed' | 'Blocked';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent' | 'Critical';
  startDate?: string;
  dueDate?: string;
  estimatedHours?: number;
  attachments?: {
    name: string;
    url: string;
    uploadedBy?: string;
    uploadedAt?: string;
  }[];
  completedAt?: string;
  comments: {
    authorName: string;
    authorEmail: string;
    message: string;
    createdAt: string;
  }[];
  createdAt: string;
}

export interface ClientItem {
  _id: string;
  clientId: string;
  organizationName: string;
  contactPerson: string;
  email: string;
  phone: string;
  industry?: string;
  billingAddress: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    taxId?: string;
  };
  assignedAccountManager?: string;
  status: 'active' | 'inactive' | 'lead';
  notes?: string;
  createdAt: string;
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface PaymentRecord {
  paymentId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  transactionReference: string;
  notes?: string;
  recordedBy?: string;
}

export interface InvoiceItem {
  _id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientAddress?: string;
  projectId?: string;
  projectTitle?: string;
  items: InvoiceLineItem[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  issueDate: string;
  dueDate: string;
  status: 'Draft' | 'Issued' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Cancelled';
  payments: PaymentRecord[];
  notes?: string;
  createdAt: string;
}

export interface QuotationItem {
  _id: string;
  quotationNumber: string;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  items: InvoiceLineItem[];
  subtotal: number;
  taxPercent: number;
  taxAmount: number;
  totalAmount: number;
  issueDate: string;
  validUntil: string;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Declined' | 'Converted to Project';
  notes?: string;
}

export interface LeaveRequestItem {
  _id: string;
  leaveId: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';
  approverName?: string;
  approverComment?: string;
  approvedAt?: string;
  createdAt: string;
}

export interface AttendanceRecordItem {
  _id: string;
  employeeId: string;
  employeeName: string;
  dateString: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: 'Present' | 'Half Day' | 'On Leave' | 'Absent';
  workMode: 'Onsite' | 'Remote' | 'Client Location';
  notes?: string;
}

export interface SupportTicketItem {
  _id: string;
  ticketId: string;
  subject: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Open' | 'Assigned' | 'In Progress' | 'Waiting for Client' | 'Resolved' | 'Closed';
  requesterType: 'Client' | 'Employee' | 'Public';
  requesterName: string;
  requesterEmail: string;
  assignedStaff?: string;
  messages: {
    senderName: string;
    senderRole: string;
    senderEmail: string;
    message: string;
    attachments?: string[];
    createdAt: string;
  }[];
  resolutionNotes?: string;
  resolvedAt?: string;
  createdAt: string;
}

export interface PlatformMetrics {
  totalEmployees: number;
  activeEmployees: number;
  activeProjects: number;
  completedProjects: number;
  overdueTasks: number;
  totalTasks: number;
  completedTasks: number;
  newEnquiries: number;
  pendingApplications: number;
  documentsAwaitingApproval: number;
  certificatesIssued: number;
  totalRevenue: number;
  outstandingInvoices: number;
  pendingLeaves: number;
  totalClients: number;
}

export interface ServiceItem {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  technologies: string[];
  faqs: { question: string; answer: string }[];
  isPublished: boolean;
  order: number;
}

export interface ProjectItem {
  _id: string;
  projectId?: string;
  title: string;
  slug: string;
  category: string;
  projectType?: string;
  priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  projectStatus?: 'Planning' | 'Not Started' | 'In Progress' | 'On Hold' | 'Under Review' | 'Completed' | 'Cancelled';
  description: string;
  shortDescription?: string;
  fullDescription?: string;
  challenge?: string;
  features?: string[];
  completionDate?: string;
  technologies: string[];
  requiredSkills?: string[];
  clientName?: string;
  clientEmail?: string;
  clientContact?: string;
  projectManager?: string;
  projectManagerId?: string;
  budget?: number;
  startDate?: string;
  targetDate?: string;
  actualCompletionDate?: string;
  progress?: number;
  healthStatus?: 'On Track' | 'At Risk' | 'Delayed' | 'Completed';
  teamMembers?: {
    employeeId?: any;
    name: string;
    email: string;
    role: string;
    responsibilities?: string;
    allocationPercentage?: number;
    assignedAt?: string;
  }[];
  documents?: {
    name: string;
    category: string;
    fileUrl: string;
    uploadedBy?: string;
    uploadedAt?: string;
    fileSize?: string;
  }[];
  clientIndustry?: string;
  problemStatement?: string;
  solution?: string;
  developmentProcess?: string[];
  measurableResults?: string[];
  liveUrl?: string;
  githubUrl?: string;
  thumbnailUrl: string;
  screenshots: string[];
  status: 'draft' | 'published' | 'archived';
  isFeatured: boolean;
  order: number;
  clientFeedback?: {
    clientName?: string;
    clientCompany?: string;
    comment?: string;
    rating?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TeamMemberItem {
  _id: string;
  name: string;
  designation: string;
  bio?: string;
  skills?: string[];
  photoUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  email?: string;
  isFounder?: boolean;
  isVisible: boolean;
  order: number;
}

export interface ReviewItem {
  _id: string;
  clientName: string;
  clientCompany?: string;
  clientRole?: string;
  rating: number;
  reviewText: string;
  projectId?: {
    _id: string;
    title: string;
    slug: string;
  };
  projectTitle?: string;
  status: 'pending' | 'approved' | 'rejected';
  isVerified: boolean;
  isFlagged: boolean;
  flagReason?: string;
  createdAt: string;
}

export interface EnquiryItem {
  _id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  service: string;
  budget?: string;
  timeline?: string;
  description: string;
  preferredContactMethod: 'email' | 'phone' | 'whatsapp';
  status: 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent' | 'In Progress' | 'Completed' | 'Rejected';
  internalNotes: {
    note: string;
    authorName: string;
    authorEmail: string;
    createdAt: string;
  }[];
  assignedTo?: {
    _id: string;
    name: string;
    email: string;
  };
  history: {
    status: string;
    changedBy: string;
    changedAt: string;
    note?: string;
  }[];
  createdAt: string;
}

export interface FAQItem {
  _id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  isPublished: boolean;
}

export interface BlogPostItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  coverImage?: string;
  category: string;
  tags: string[];
  readTimeMinutes: number;
  isPublished: boolean;
  publishedAt: string;
}

export interface CompanySettingsData {
  companyName: string;
  tagline: string;
  heroHeadline?: string;
  heroSubtitle?: string;
  heroBadge?: string;
  aboutStory: string;
  mission: string;
  vision: string;
  values: { title: string; description: string; icon?: string }[];
  contactEmail: string;
  phone: string;
  address: string;
  whatsappNumber?: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    instagram?: string;
    youtube?: string;
  };
  branding: {
    primaryColor: string;
    accentColor: string;
    logoUrl: string;
  };
  stats?: {
    yearsExperience: number;
    expertsCount: number;
    projectsDelivered: number;
    clientSatisfaction: number;
  };
  maintenanceMode: boolean;
  publicWebsiteConfig: {
    enableEnquiries: boolean;
    enableReviews: boolean;
    enableBlog: boolean;
    showStats: boolean;
  };
}

export interface NotificationItem {
  _id: string;
  title: string;
  message: string;
  type: 'enquiry' | 'review' | 'system' | 'security';
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export interface AuditLogItem {
  _id: string;
  userEmail: string;
  userRole: string;
  action: string;
  module: string;
  details?: Record<string, any>;
  ipAddress?: string;
  createdAt: string;
}
