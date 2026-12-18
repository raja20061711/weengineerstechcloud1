import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';
import { JobPosting } from '../models/JobPosting.js';
import { JobApplication } from '../models/JobApplication.js';
import { OnboardingRecord } from '../models/OnboardingRecord.js';
import { logAudit } from '../utils/audit.js';

export const generateNextApplicationId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  const count = await JobApplication.countDocuments();
  return `WTE-APP-${year}-${String(count + 1).padStart(4, '0')}`;
};

// PUBLIC ENDPOINTS
export const getPublicJobs = async (_req: Request, res: Response): Promise<void> => {
  try {
    const jobs = await JobPosting.find({ status: 'Active' }).sort({ createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching careers' });
  }
};

export const getPublicJobBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const job = await JobPosting.findOne({ slug: req.params.slug, status: 'Active' });
    if (!job) {
      res.status(404).json({ success: false, message: 'Position not found or no longer active' });
      return;
    }
    res.json({ success: true, job });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching position' });
  }
};

export const submitJobApplicationPublic = async (req: Request, res: Response): Promise<void> => {
  try {
    const { jobId, applicantName, email, phone, resumeUrl, portfolioUrl, coverLetter } = req.body;

    if (!jobId || !applicantName || !email || !phone || !resumeUrl) {
      res.status(400).json({ success: false, message: 'Please provide all required application details and resume.' });
      return;
    }

    const job = await JobPosting.findById(jobId);
    if (!job || job.status !== 'Active') {
      res.status(400).json({ success: false, message: 'The position applied for is no longer accepting submissions.' });
      return;
    }

    const applicationId = await generateNextApplicationId();

    const application = await JobApplication.create({
      applicationId,
      jobId: job._id,
      jobTitle: job.title,
      applicantName,
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      resumeUrl,
      portfolioUrl,
      coverLetter,
      status: 'Applied',
    });

    res.status(201).json({
      success: true,
      message: 'Your application has been received successfully. Our talent team will review your profile.',
      applicationId: application.applicationId,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error submitting application' });
  }
};

// ADMIN / HR ENDPOINTS
export const getJobPostingsAdmin = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const jobs = await JobPosting.find().sort({ createdAt: -1 });
    res.json({ success: true, jobs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching job postings' });
  }
};

export const createJobPostingAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, department, location, employmentType, experienceLevel, overview, responsibilities, requirements, benefits, salaryRange, deadline, status } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const job = await JobPosting.create({
      title,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      department,
      location: location || 'Onsite / Hybrid',
      employmentType: employmentType || 'Full-Time',
      experienceLevel: experienceLevel || 'Entry-Level',
      overview,
      responsibilities: Array.isArray(responsibilities) ? responsibilities : (responsibilities ? responsibilities.split('\n').filter(Boolean) : []),
      requirements: Array.isArray(requirements) ? requirements : (requirements ? requirements.split('\n').filter(Boolean) : []),
      benefits: Array.isArray(benefits) ? benefits : (benefits ? benefits.split('\n').filter(Boolean) : []),
      salaryRange,
      deadline: deadline ? new Date(deadline) : undefined,
      status: status || 'Active',
    });

    res.status(201).json({ success: true, message: 'Job posting created successfully', job });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error creating job posting' });
  }
};

export const updateJobPostingAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const updated = await JobPosting.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    if (!updated) {
      res.status(404).json({ success: false, message: 'Job posting not found' });
      return;
    }
    res.json({ success: true, message: 'Job posting updated successfully', job: updated });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating job posting' });
  }
};

export const deleteJobPostingAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await JobPosting.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Job posting removed successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error deleting job posting' });
  }
};

export const getJobApplicationsAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, jobId, search } = req.query;
    const filter: any = {};
    if (status && status !== 'all') filter.status = status;
    if (jobId && jobId !== 'all') filter.jobId = jobId;
    if (search) {
      filter.$or = [
        { applicantName: { $regex: String(search), $options: 'i' } },
        { email: { $regex: String(search), $options: 'i' } },
        { applicationId: { $regex: String(search), $options: 'i' } },
      ];
    }

    const applications = await JobApplication.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, applications });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error fetching applications' });
  }
};

export const updateJobApplicationStatusAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await JobApplication.findByIdAndUpdate(id, { status }, { new: true });
    if (!application) {
      res.status(404).json({ success: false, message: 'Application record not found' });
      return;
    }

    res.json({ success: true, message: `Application status updated to ${status}`, application });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error updating application status' });
  }
};

export const addInterviewFeedbackAdmin = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { round, feedback, rating } = req.body;

    const application = await JobApplication.findById(id);
    if (!application) {
      res.status(404).json({ success: false, message: 'Application record not found' });
      return;
    }

    application.interviewNotes.push({
      interviewer: req.user?.name || 'Talent Assessor',
      round: round || 'Technical Evaluation',
      date: new Date(),
      feedback,
      rating: Number(rating) || 5,
    });

    await application.save();

    res.json({ success: true, message: 'Evaluation feedback recorded', application });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error saving interview feedback' });
  }
};

// Convert Selected Candidate directly into Onboarding Workflow
export const convertCandidateToOnboarding = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { applicationId, joiningDate, department, designation, reportingManager } = req.body;
    const application = await JobApplication.findById(applicationId);
    if (!application) {
      res.status(404).json({ success: false, message: 'Application not found' });
      return;
    }

    const year = new Date().getFullYear();
    const count = await OnboardingRecord.countDocuments();
    const onboardingId = `WTE-ONB-${year}-${String(count + 1).padStart(4, '0')}`;

    const defaultChecklist = [
      { id: '1', task: 'Official Offer Letter Accepted & Signed', completed: true, completedAt: new Date() },
      { id: '2', task: 'Government ID & Proof of Address Verified', completed: false },
      { id: '3', task: 'Educational & Professional Credentials Verified', completed: false },
      { id: '4', task: 'Company Equipment & IT Account Provisioned', completed: false },
      { id: '5', task: 'NDAs & Information Security Policies Acknowledged', completed: false },
      { id: '6', task: 'Reporting Manager & Team Introduction Session Scheduled', completed: false },
    ];

    const defaultDocs = [
      { name: 'Government ID / Passport / Aadhaar', status: 'Submitted' as const, fileUrl: application.resumeUrl },
      { name: 'Degree / Academic Transcript', status: 'Pending' as const },
      { name: 'Signed Offer Acceptance', status: 'Pending' as const },
    ];

    const onboarding = await OnboardingRecord.create({
      onboardingId,
      candidateName: application.applicantName,
      email: application.email,
      phone: application.phone,
      department: department || 'Engineering',
      designation: designation || application.jobTitle,
      joiningDate: joiningDate ? new Date(joiningDate) : new Date(Date.now() + 14 * 86400000),
      reportingManager: reportingManager || 'Head of Engineering',
      checklist: defaultChecklist,
      documents: defaultDocs,
      status: 'Initiated',
    });

    application.status = 'Selected';
    await application.save();

    await logAudit(
      req.user?._id?.toString() || 'system',
      'INITIATE_ONBOARDING',
      'OnboardingRecord',
      onboarding._id.toString(),
      { candidate: application.applicantName, onboardingId },
      req.ip || '127.0.0.1'
    );

    res.status(201).json({
      success: true,
      message: 'Candidate transitioned to onboarding successfully',
      onboarding,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Error initializing onboarding' });
  }
};

