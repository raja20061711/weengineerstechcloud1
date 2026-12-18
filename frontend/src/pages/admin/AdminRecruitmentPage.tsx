import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { JobPostingItem, JobApplicationItem } from '../../types';
import {
  Briefcase,
  Users,
  Plus,
  FileText,
  Star,
  CheckCircle2,
  XCircle,
  ExternalLink,
  MessageSquare,
  ArrowRight,
  X,
  Clock,
  MapPin,
} from 'lucide-react';

export const AdminRecruitmentPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'applications' | 'jobs'>('applications');
  const [jobs, setJobs] = useState<JobPostingItem[]>([]);
  const [applications, setApplications] = useState<JobApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  // Job Posting Modal
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDepartment, setNewDepartment] = useState('Software Engineering');
  const [newLocation, setNewLocation] = useState('Hybrid / Remote');
  const [newType, setNewType] = useState('Full-Time');
  const [newOverview, setNewOverview] = useState('');
  const [newSalary, setNewSalary] = useState('');
  const [submittingJob, setSubmittingJob] = useState(false);

  // Candidate Details Modal
  const [selectedApp, setSelectedApp] = useState<JobApplicationItem | null>(null);
  const [feedbackRound, setFeedbackRound] = useState('Technical Interview');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [jobsRes, appsRes] = await Promise.all([
        api.getJobPostingsAdmin(),
        api.getJobApplicationsAdmin({ status: statusFilter }),
      ]);
      if (jobsRes.success) setJobs(jobsRes.jobs);
      if (appsRes.success) setApplications(appsRes.applications);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [statusFilter]);

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingJob(true);
    try {
      const res = await api.createJobPostingAdmin({
        title: newTitle,
        department: newDepartment,
        location: newLocation,
        employmentType: newType,
        overview: newOverview,
        salaryRange: newSalary,
        status: 'Active',
      });
      if (res.success) {
        setIsJobModalOpen(false);
        setNewTitle('');
        setNewOverview('');
        setNewSalary('');
        fetchData();
      }
    } catch (err: any) {
      alert(err.message || 'Error creating job vacancy');
    } finally {
      setSubmittingJob(false);
    }
  };

  const handleUpdateStatus = async (appId: string, newStatus: string) => {
    try {
      await api.updateJobApplicationStatus(appId, newStatus);
      fetchData();
      if (selectedApp && selectedApp._id === appId) {
        setSelectedApp((prev) => (prev ? { ...prev, status: newStatus as any } : null));
      }
    } catch (err: any) {
      alert(err.message || 'Error updating application status');
    }
  };

  const handleAddFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    setSubmittingFeedback(true);
    try {
      const res = await api.addInterviewFeedback(selectedApp._id, {
        round: feedbackRound,
        feedback: feedbackNote,
        rating: feedbackRating,
      });
      if (res.success) {
        setFeedbackNote('');
        setSelectedApp(res.application);
        fetchData();
      }
    } catch (err: any) {
      alert(err.message || 'Error recording evaluation');
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const handleConvertToOnboarding = async (app: JobApplicationItem) => {
    if (!window.confirm(`Initiate official employee onboarding for ${app.applicantName}?`)) return;
    try {
      const res = await api.convertCandidateToOnboarding({
        applicationId: app._id,
        department: 'Software Engineering',
        designation: app.jobTitle,
      });
      if (res.success) {
        alert(`Candidate successfully transitioned to Onboarding Record: ${res.onboarding.onboardingId}`);
        fetchData();
        setSelectedApp(null);
      }
    } catch (err: any) {
      alert(err.message || 'Error initiating onboarding');
    }
  };

  const pipelineStages = ['Applied', 'Screening', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Briefcase className="w-6 h-6 text-[#E6C875]" />
            Recruitment & Talent Operations
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage vacancies, track candidate application stages, and convert selected talent into onboarding.
          </p>
        </div>

        <button
          onClick={() => setIsJobModalOpen(true)}
          className="btn-primary text-xs py-2.5 px-4 font-semibold flex items-center gap-2 shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create Job Vacancy
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08]">
        <button
          onClick={() => setActiveTab('applications')}
          className={`pb-3 px-4 text-xs font-bold transition-colors border-b-2 cursor-pointer ${
            activeTab === 'applications'
              ? 'border-[#E6C875] text-[#E6C875]'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Candidate Pipeline ({applications.length})
        </button>
        <button
          onClick={() => setActiveTab('jobs')}
          className={`pb-3 px-4 text-xs font-bold transition-colors border-b-2 cursor-pointer ${
            activeTab === 'jobs'
              ? 'border-[#E6C875] text-[#E6C875]'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Active Job Postings ({jobs.length})
        </button>
      </div>

      {/* Applications View */}
      {activeTab === 'applications' && (
        <div className="space-y-4">
          {/* Pipeline stage filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                statusFilter === 'all'
                  ? 'bg-gradient-to-r from-[#D4972C] to-[#E6C875] text-slate-950 font-bold'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              All Candidates
            </button>
            {pipelineStages.map((stg) => (
              <button
                key={stg}
                onClick={() => setStatusFilter(stg)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                  statusFilter === stg
                    ? 'bg-gradient-to-r from-[#D4972C] to-[#E6C875] text-slate-950 font-bold'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                {stg}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl backdrop-blur-xl overflow-hidden">
            {loading ? (
              <div className="p-16 text-center text-slate-400 text-xs">Loading candidates...</div>
            ) : applications.length === 0 ? (
              <div className="p-16 text-center text-slate-400 text-xs">No candidate applications in this stage.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[11px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                    <tr>
                      <th className="py-3 px-4">Applicant</th>
                      <th className="py-3 px-4">Job Role</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Stage</th>
                      <th className="py-3 px-4">Resume</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {applications.map((app) => (
                      <tr key={app._id} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-3 px-4">
                          <div className="font-bold text-white">{app.applicantName}</div>
                          <div className="font-mono text-[10px] text-slate-400">{app.applicationId}</div>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-200">{app.jobTitle}</td>
                        <td className="py-3 px-4 text-slate-400">
                          <div>{app.email}</div>
                          <div className="text-[11px]">{app.phone}</div>
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={app.status}
                            onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                            className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-slate-200 outline-none focus:border-[#D4972C]"
                          >
                            {pipelineStages.map((s) => (
                              <option key={s} value={s} className="bg-[#121626] text-white">
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4">
                          <a
                            href={app.resumeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#E6C875] hover:underline font-semibold"
                          >
                            <FileText className="w-3.5 h-3.5" /> View Link
                          </a>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedApp(app)}
                              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-semibold text-xs cursor-pointer"
                            >
                              Review
                            </button>
                            {app.status === 'Selected' && (
                              <button
                                onClick={() => handleConvertToOnboarding(app)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 font-semibold text-xs flex items-center gap-1 cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" /> Onboard
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Jobs View */}
      {activeTab === 'jobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <div key={job._id} className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] p-5 shadow-xl space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/30">{job.department}</span>
                  <h3 className="font-bold text-white text-base mt-1">{job.title}</h3>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  {job.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{job.overview}</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" /> {job.location}
                </span>
                <span className="font-semibold text-[#E6C875]">{job.salaryRange || 'Competitive'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Candidate Review Drawer Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95 my-8">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 pb-4 border-b border-white/[0.08]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                Candidate Evaluation Record
              </span>
              <h2 className="text-2xl font-extrabold text-white">{selectedApp.applicantName}</h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1">
                <span>Role: <strong className="text-slate-200">{selectedApp.jobTitle}</strong></span>
                <span>&bull;</span>
                <span>Ref: <strong className="font-mono text-[#E6C875]">{selectedApp.applicationId}</strong></span>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-white/[0.03] rounded-xl p-3.5 border border-white/[0.08] grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Email</span>
                  <span className="font-semibold text-white">{selectedApp.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Phone</span>
                  <span className="font-semibold text-white">{selectedApp.phone}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Resume Link</span>
                  <a
                    href={selectedApp.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#E6C875] hover:underline font-semibold flex items-center gap-1 mt-0.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> {selectedApp.resumeUrl}
                  </a>
                </div>
              </div>

              {selectedApp.coverLetter && (
                <div>
                  <span className="font-bold text-slate-300 block mb-1">Cover Letter / Statement:</span>
                  <p className="bg-white/[0.03] p-3 rounded-xl border border-white/[0.08] text-slate-300 leading-relaxed italic">
                    "{selectedApp.coverLetter}"
                  </p>
                </div>
              )}

              {/* Existing Interview Feedback Log */}
              <div>
                <span className="font-bold text-white block mb-2">Evaluation History:</span>
                {selectedApp.interviewNotes && selectedApp.interviewNotes.length > 0 ? (
                  <div className="space-y-2">
                    {selectedApp.interviewNotes.map((note, idx) => (
                      <div key={idx} className="p-3 bg-white/[0.03] border border-white/[0.08] rounded-xl">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-white">{note.round}</span>
                          <span className="text-amber-400 font-bold flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400" /> {note.rating}/5
                          </span>
                        </div>
                        <p className="text-slate-300 leading-relaxed">{note.feedback}</p>
                        <span className="text-[10px] text-slate-500 block mt-1">Evaluator: {note.interviewer}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 text-xs">No formal interview evaluations recorded yet.</p>
                )}
              </div>

              {/* Add Feedback Form */}
              <form onSubmit={handleAddFeedback} className="pt-3 border-t border-white/[0.08] space-y-3">
                <span className="font-bold text-white block">Record New Evaluation:</span>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      value={feedbackRound}
                      onChange={(e) => setFeedbackRound(e.target.value)}
                      placeholder="Round (e.g. Technical Round 1)"
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                    />
                  </div>
                  <div>
                    <select
                      value={feedbackRating}
                      onChange={(e) => setFeedbackRating(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#D4972C]"
                    >
                      <option value="5">5 / 5 - Exceptional Competence</option>
                      <option value="4">4 / 5 - Strong Candidate</option>
                      <option value="3">3 / 5 - Meets Baseline</option>
                      <option value="2">2 / 5 - Below Standard</option>
                      <option value="1">1 / 5 - Not Recommended</option>
                    </select>
                  </div>
                </div>
                <textarea
                  rows={2}
                  required
                  value={feedbackNote}
                  onChange={(e) => setFeedbackNote(e.target.value)}
                  placeholder="Specific assessment comments on algorithm design, communication, and culture fit..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-[#D4972C]"
                />
                <button
                  type="submit"
                  disabled={submittingFeedback}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#E6C875] text-xs font-semibold cursor-pointer"
                >
                  {submittingFeedback ? 'Saving...' : 'Add Evaluation Feedback'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Create Job Modal */}
      {isJobModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsJobModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-1">Publish New Job Vacancy</h2>
            <p className="text-xs text-slate-400 mb-4">Will immediately appear on public careers page.</p>

            <form onSubmit={handleCreateJob} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Senior Cloud DevOps Engineer"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Department</label>
                  <select
                    value={newDepartment}
                    onChange={(e) => setNewDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                    <option value="Quality Assurance">Quality Assurance</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Employment Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  >
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Location & Mode</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Bengaluru / Hybrid"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Compensation / Range</label>
                <input
                  type="text"
                  value={newSalary}
                  onChange={(e) => setNewSalary(e.target.value)}
                  placeholder="e.g. ₹16,00,000 - ₹24,00,000 PA"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Overview Description *</label>
                <textarea
                  rows={3}
                  required
                  value={newOverview}
                  onChange={(e) => setNewOverview(e.target.value)}
                  placeholder="Summary of responsibilities and core project scope..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 resize-none focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsJobModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button type="submit" disabled={submittingJob} className="btn-primary py-2 px-5 font-semibold cursor-pointer">
                  {submittingJob ? 'Publishing...' : 'Publish Opening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

