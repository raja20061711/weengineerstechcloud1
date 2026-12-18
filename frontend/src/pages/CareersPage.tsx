import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { JobPostingItem } from '../types';
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle,
  X,
  FileText,
  Layers,
  Shield,
  GraduationCap,
} from 'lucide-react';

export const CareersPage: React.FC = () => {
  const [jobs, setJobs] = useState<JobPostingItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Application Modal state
  const [applyingJob, setApplyingJob] = useState<JobPostingItem | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successAppId, setSuccessAppId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.getPublicJobs();
        if (res.success && Array.isArray(res.jobs)) {
          setJobs(res.jobs);
        }
      } catch (err) {
        console.warn('Failed to load careers listings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingJob) return;

    if (!applicantName || !email || !phone || !resumeUrl) {
      setFormError('Please fill in all required fields including your resume link.');
      return;
    }

    setSubmitting(true);
    setFormError(null);

    try {
      const res = await api.submitJobApplication({
        jobPostingId: applyingJob._id,
        applicantName,
        email,
        phone,
        resumeUrl,
        portfolioUrl: portfolioUrl || undefined,
        coverLetter: coverLetter || undefined,
      });

      if (res.success && res.applicationId) {
        setSuccessAppId(res.applicationId);
      } else {
        setFormError(res.message || 'Failed to submit application. Please try again.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred during application dispatch.';
      setFormError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const closeApplyModal = () => {
    setApplyingJob(null);
    setSuccessAppId(null);
    setFormError(null);
    setApplicantName('');
    setEmail('');
    setPhone('');
    setResumeUrl('');
    setPortfolioUrl('');
    setCoverLetter('');
  };

  return (
    <div className="pt-[72px] bg-[#070709] text-white min-h-screen">

      {/* ── Header Banner ── */}
      <section className="bg-[#070709] border-b border-white/[0.06] py-16 md:py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#E5A93C]/10 blur-[130px]" />

        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#E5A93C]" />
            <span className="lbl-gold">CAREERS & OPPORTUNITIES</span>
            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#E5A93C]" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
            Architect The Future of <span className="text-gradient-gold">Digital Systems</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We are looking for disciplined software engineers, creative problem-solvers, and ambitious interns who take pride in technical rigor and human-centered design.
          </p>
        </div>
      </section>

      {/* ── Main Content: Openings ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold text-white font-heading">Active Openings &amp; Internships</h2>
            <p className="text-xs text-gray-400 mt-0.5">Explore current vacancies and start your technical application.</p>
          </div>
          <div className="px-3.5 py-1.5 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#E5A93C] text-xs font-bold">
            {jobs.length} Positions Available
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-2 border-[#E5A93C] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-gray-400">Loading open opportunities...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job._id}
                className="card-luxury p-6 sm:p-8"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold text-black bg-[#E5A93C]">
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <MapPin className="w-3.5 h-3.5 text-[#E5A93C]" /> {job.location}
                      </span>
                      <span className="text-gray-600">•</span>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3.5 h-3.5 text-[#E5A93C]" /> {job.employmentType}
                      </span>
                      {job.salaryRange && (
                        <>
                          <span className="text-gray-600">•</span>
                          <span className="text-xs font-semibold text-[#F7C66B]">{job.salaryRange}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-white font-heading">
                      {job.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-3xl">
                      {job.overview}
                    </p>

                    {job.responsibilities && job.responsibilities.length > 0 && (
                      <div className="pt-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5A93C]">
                          Key Responsibilities:
                        </span>
                        <ul className="mt-1 space-y-1">
                          {job.responsibilities.slice(0, 3).map((r, i) => (
                            <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A93C] flex-shrink-0 mt-0.5" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.requirements && job.requirements.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {job.requirements.map((req, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#E5A93C] text-[11px] font-mono">
                            {req}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 w-full lg:w-auto">
                    <button
                      onClick={() => setApplyingJob(job)}
                      className="btn-gold-solid w-full lg:w-auto text-xs py-3 px-6 cursor-pointer"
                    >
                      Apply Now <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-gray-500 text-center">
                      Reviewed within 48 hours
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {jobs.length === 0 && (
              <div className="card-luxury text-center py-16 p-8">
                <Briefcase className="w-10 h-10 text-[#E5A93C] mx-auto mb-3" />
                <h3 className="text-base font-bold text-white">No active listings at this moment</h3>
                <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                  We are always open to meeting talented engineers. Send your resume directly to our talent panel.
                </p>
                <a
                  href="mailto:careers@weengineers.tech"
                  className="btn-gold-solid inline-flex text-xs mt-4"
                >
                  Send Open Speculative Application
                </a>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ── Culture & Engineering Standards ── */}
      <section className="bg-[#0A0B10] border-t border-white/[0.06] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="lbl-gold">ENGINEERING CULTURE</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-2">Why Build at WeEngineersTech?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-luxury">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-[#E5A93C]/40 flex items-center justify-center text-[#E5A93C] mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-2 font-heading">Modern Architectural Freedom</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Work directly with modern stacks: React, TypeScript, Node.js, distributed databases, and cloud-native systems. No legacy debt.
              </p>
            </div>

            <div className="card-luxury">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-[#E5A93C]/40 flex items-center justify-center text-[#E5A93C] mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-2 font-heading">Meritocracy &amp; Direct Access</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Flat hierarchy where the best architectural arguments win. Direct feedback from senior leads and founders.
              </p>
            </div>

            <div className="card-luxury">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-[#E5A93C]/40 flex items-center justify-center text-[#E5A93C] mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white mb-2 font-heading">Structured Internship Mentorship</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Interns contribute directly to production deployments, learn Git workflows, code reviews, and earn verifiable cryptographic certificates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Application Modal ── */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#0E1017] border border-white/10 rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl my-8">
            <button
              onClick={closeApplyModal}
              className="absolute top-5 right-5 text-gray-400 hover:text-white p-2 rounded-full bg-white/5"
            >
              <X className="w-4 h-4" />
            </button>

            {successAppId ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#F7C66B] flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(229,169,60,0.3)]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">Application Transmitted!</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto">
                  Thank you, <strong className="text-white">{applicantName}</strong>. Our engineering leads will review your credentials within 48 hours.
                </p>
                <div className="p-3 bg-white/[0.02] border border-white/10 rounded-xl text-left text-xs text-gray-300">
                  <span className="font-mono text-[10px] text-gray-500 block">APPLICATION TRACKING IDENTIFIER</span>
                  <span className="font-mono font-bold text-[#E5A93C]">{successAppId}</span>
                </div>
                <button
                  onClick={closeApplyModal}
                  className="btn-gold-solid w-full text-xs py-3"
                >
                  Close &amp; Return to Openings
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="lbl-gold mb-1">CANDIDATE APPLICATION</span>
                  <h3 className="text-xl font-extrabold text-white font-heading">{applyingJob.title}</h3>
                  <p className="text-xs text-gray-400">Department: {applyingJob.department} • {applyingJob.location}</p>
                </div>

                {formError && (
                  <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {formError}
                  </div>
                )}

                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">Full Legal Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Anand Sharma"
                      className="input-dark text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="anand@example.com"
                        className="input-dark text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-300 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        className="input-dark text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">
                      Resume Link / Cloud Drive URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={resumeUrl}
                      onChange={(e) => setResumeUrl(e.target.value)}
                      placeholder="https://drive.google.com/your-resume-link"
                      className="input-dark text-xs"
                    />
                    <p className="text-[10px] text-gray-500 mt-1">
                      Ensure link access permissions allow viewing by our review panel.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">
                      GitHub / Portfolio Link (Optional)
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://github.com/yourusername"
                      className="input-dark text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-300 mb-1">
                      Statement of Interest / Cover Letter
                    </label>
                    <textarea
                      rows={3}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="Briefly describe your technical background and why you wish to join WeEngineersTech..."
                      className="input-dark text-xs resize-none"
                    />
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={closeApplyModal}
                      className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold-solid text-xs py-2.5 px-6 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? 'Transmitting...' : 'Submit Application'}
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;
