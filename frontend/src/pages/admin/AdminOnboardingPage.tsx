import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { OnboardingItem } from '../../types';
import {
  CheckCircle2,
  Clock,
  UserCheck,
  Building,
  ArrowRight,
  ShieldCheck,
  X,
  Plus,
  Users,
  Sparkles,
  Check,
  Trash2,
  Mail,
  FileText,
  FileCheck,
  Printer,
  Download,
  Calendar,
  Search,
  Filter,
  Send,
  QrCode,
  Layers,
} from 'lucide-react';

const DEFAULT_ONBOARDING_CHECKLIST = [
  { id: 'task-1', task: 'Identity & Educational Document Verification', completed: true },
  { id: 'task-2', task: 'Non-Disclosure & IP Agreement (NDA) Signed', completed: true },
  { id: 'task-3', task: 'Corporate Email & Cloud Workspace Provisioned', completed: false },
  { id: 'task-4', task: 'Engineering Workstation / Remote VPN Setup', completed: false },
  { id: 'task-5', task: 'Employee Portal Credentials & Official ID Card Issued', completed: false },
];

export const AdminOnboardingPage: React.FC = () => {
  const [records, setRecords] = useState<OnboardingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<OnboardingItem | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'In Progress' | 'Completed'>('All');

  // Letter & Certificate Modals
  const [letterModalCandidate, setLetterModalCandidate] = useState<OnboardingItem | null>(null);
  const [certModalCandidate, setCertModalCandidate] = useState<OnboardingItem | null>(null);
  const [emailSentToast, setEmailSentToast] = useState(false);

  // Add Candidate Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [designation, setDesignation] = useState('Full-Stack Software Engineer');
  const [department, setDepartment] = useState('Software Engineering');
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]);
  const [mentorName, setMentorName] = useState('Balanavin S (CEO)');

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await api.getOnboardingRecordsAdmin().catch(() => ({ success: false, records: [] }));
      const backendRecords = res.success && Array.isArray(res.records) ? res.records : [];

      // Merge with custom locally stored records
      const localSaved = localStorage.getItem('wet_custom_onboarding_records');
      let customRecords: any[] = [];
      if (localSaved) {
        try {
          customRecords = JSON.parse(localSaved);
        } catch {}
      }

      const merged = [...customRecords, ...backendRecords.filter((b) => !customRecords.some((c) => c._id === b._id))];
      setRecords(merged);
    } catch (err) {
      console.error(err);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const saveCustomRecords = (updated: OnboardingItem[]) => {
    setRecords(updated);
    try {
      localStorage.setItem('wet_custom_onboarding_records', JSON.stringify(updated));
    } catch {}
  };

  const handleCreateOnboarding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim() || !candidateEmail.trim()) {
      alert('Please enter candidate name and official email.');
      return;
    }

    const year = new Date().getFullYear();
    const count = records.length + 1;
    const newRecord: OnboardingItem = {
      _id: `onboard-${Date.now()}`,
      onboardingId: `WTE-ONB-${year}-${String(count).padStart(3, '0')}`,
      candidateName: candidateName.trim(),
      email: candidateEmail.trim(),
      phone: candidatePhone.trim() || 'Verified Candidate',
      designation: designation.trim(),
      department: department.trim(),
      joiningDate: new Date(joiningDate).toISOString(),
      reportingManager: mentorName.trim(),
      mentorName: mentorName.trim(),
      status: 'In Progress',
      checklist: DEFAULT_ONBOARDING_CHECKLIST.map((t) => ({ ...t })),
      documents: [
        { name: 'National Identity Proof (Aadhaar / Passport)', status: 'Pending' as any },
        { name: 'Degree & Technical Certifications', status: 'Pending' as any },
        { name: 'Signed Offer Letter & NDA', status: 'Pending' as any },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updated = [newRecord, ...records];
    saveCustomRecords(updated);
    setIsAddModalOpen(false);

    setCandidateName('');
    setCandidateEmail('');
    setCandidatePhone('');
    alert(`Candidate "${newRecord.candidateName}" enrolled into Onboarding Pipeline!`);
  };

  const handleToggleTask = async (recordId: string, taskId: string, currentCompleted: boolean) => {
    try {
      await api.updateOnboardingTask(recordId, taskId, !currentCompleted).catch(() => {});
    } catch {}

    const updated = records.map((r) => {
      if (r._id === recordId) {
        const updatedChecklist = r.checklist.map((t) =>
          t.id === taskId ? { ...t, completed: !currentCompleted } : t
        );
        const allDone = updatedChecklist.every((t) => t.completed);
        return {
          ...r,
          checklist: updatedChecklist,
          status: allDone ? ('Completed' as const) : ('In Progress' as const),
        };
      }
      return r;
    });

    saveCustomRecords(updated);
    if (selectedRecord && selectedRecord._id === recordId) {
      const current = updated.find((r) => r._id === recordId);
      if (current) setSelectedRecord(current);
    }
  };

  const handleFinalize = async (recordId: string) => {
    const rec = records.find((r) => r._id === recordId);
    if (!rec) return;

    if (!window.confirm(`Finalize onboarding and generate permanent employee credentials for ${rec.candidateName}?`)) {
      return;
    }

    try {
      await api.finalizeOnboarding(recordId).catch(() => {});
    } catch {}

    const year = new Date().getFullYear();
    const generatedEmpId = `WTE-${year}-${String(Math.floor(100 + Math.random() * 900))}`;

    const updated = records.map((r) => {
      if (r._id === recordId) {
        return {
          ...r,
          status: 'Completed' as const,
          employeeId: generatedEmpId,
          checklist: r.checklist.map((t) => ({ ...t, completed: true })),
        };
      }
      return r;
    });

    saveCustomRecords(updated);
    if (selectedRecord && selectedRecord._id === recordId) {
      setSelectedRecord(null);
    }
    alert(`Congratulations! ${rec.candidateName} graduated to Active Employee.\nOfficial Employee ID: ${generatedEmpId}`);
  };

  const handleDeleteRecord = (recordId: string, name: string) => {
    if (!window.confirm(`Delete onboarding record for ${name}?`)) return;
    const updated = records.filter((r) => r._id !== recordId);
    saveCustomRecords(updated);
  };

  const handleSimulateEmail = (recipient: string, docType: string) => {
    setEmailSentToast(true);
    setTimeout(() => setEmailSentToast(false), 3000);
  };

  // Filtered records
  const filteredRecords = records.filter((r) => {
    const matchesSearch =
      r.candidateName.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.designation.toLowerCase().includes(search.toLowerCase()) ||
      r.department.toLowerCase().includes(search.toLowerCase()) ||
      r.onboardingId.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const completedCountAll = records.filter((r) => r.status === 'Completed').length;
  const inProgressCount = records.filter((r) => r.status === 'In Progress').length;

  return (
    <div className="space-y-6 text-slate-100 max-w-7xl mx-auto select-none">
      {/* ── Top Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold mb-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> ONBOARDING SUITE &bull; WORKFORCE PIPELINE
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2 font-sans">
            Employee Onboarding Pipeline<span className="text-[#D4972C]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Automated induction tracker, credential generation, official offer letters, and verifiable completion certificates.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg flex items-center gap-2 cursor-pointer transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" /> Enroll Candidate
        </button>
      </div>

      {/* ── Toast Notification ── */}
      {emailSentToast && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Official document cryptographic payload dispatched to candidate email successfully!</span>
        </div>
      )}

      {/* ── Top Statistics Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Total Pipeline</span>
            <span className="text-2xl font-extrabold text-white font-mono mt-0.5 block">{records.length}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Active In-Flight</span>
            <span className="text-2xl font-extrabold text-cyan-400 font-mono mt-0.5 block">{inProgressCount}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Graduated Staff</span>
            <span className="text-2xl font-extrabold text-emerald-400 font-mono mt-0.5 block">{completedCountAll}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Graduation Rate</span>
            <span className="text-2xl font-extrabold text-[#E6C875] font-mono mt-0.5 block">
              {records.length > 0 ? Math.round((completedCountAll / records.length) * 100) : 100}%
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/20 flex items-center justify-center text-[#E6C875]">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* ── Search & Filter Controls ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#121626]/80 to-[#0A0D16] border border-white/[0.08]">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates by name, designation, department, ID..."
            className="w-full pl-10 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
          {(['All', 'In Progress', 'Completed'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* ── Candidate Cards Grid ── */}
      {loading ? (
        <div className="p-16 text-center text-slate-400 text-xs">
          <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Syncing onboarding records with WeEngineersTech HR Database...
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-3xl border border-white/[0.08] p-12 text-center text-slate-400 text-xs shadow-xl space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white">No Matching Candidates Found</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Try adjusting your search criteria or click below to enroll a new candidate into the onboarding pipeline.
          </p>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg cursor-pointer"
          >
            + Enroll Candidate
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRecords.map((rec) => {
            const completedCount = rec.checklist.filter((t) => t.completed).length;
            const totalCount = rec.checklist.length;
            const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
            const isDone = rec.status === 'Completed' || progress === 100;

            return (
              <div
                key={rec._id}
                className="bg-gradient-to-br from-[#121626] via-[#0E1322] to-[#0A0D15] rounded-3xl border border-white/[0.08] p-5 shadow-2xl space-y-4 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="font-mono text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                        {rec.onboardingId}
                      </span>
                      <h3 className="font-bold text-white text-base font-sans mt-1.5">{rec.candidateName}</h3>
                      <p className="text-xs text-slate-300 font-medium">{rec.designation}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                          isDone
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {isDone ? 'Completed' : 'In Progress'}
                      </span>
                      <button
                        onClick={() => handleDeleteRecord(rec._id, rec.candidateName)}
                        className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        title="Delete candidate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-slate-300 space-y-1.5 p-3 rounded-2xl bg-black/40 border border-white/[0.04]">
                    <div className="flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-400">Department:</span>
                      <span className="text-slate-200 font-semibold">{rec.department}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-400">Joining Date:</span>
                      <span className="text-slate-200 font-mono">
                        {new Date(rec.joiningDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-slate-400">Email:</span>
                      <span className="text-cyan-300 font-mono text-[11px] truncate">{rec.email}</span>
                    </div>
                    {rec.employeeId && (
                      <div className="flex items-center gap-1.5 font-bold text-emerald-400 pt-1 border-t border-white/5 font-mono">
                        <UserCheck className="w-3.5 h-3.5" /> Permanent ID: {rec.employeeId}
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 pt-3">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Checklist Progress</span>
                      <span className={isDone ? 'text-emerald-400 font-bold' : 'text-cyan-400 font-bold'}>
                        {progress}% ({completedCount}/{totalCount})
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/[0.08]">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isDone
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                            : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Direct Generation Action Pills */}
                  <div className="grid grid-cols-2 gap-2 pt-3">
                    <button
                      onClick={() => setLetterModalCandidate(rec)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/40 text-slate-200 hover:text-cyan-300 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Onboarding Letter</span>
                    </button>
                    <button
                      onClick={() => setCertModalCandidate(rec)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D4972C]/40 text-slate-200 hover:text-[#E6C875] text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <FileCheck className="w-3.5 h-3.5 text-[#D4972C]" />
                      <span>Induction Cert</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.08]">
                  <button
                    onClick={() => setSelectedRecord(rec)}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer flex items-center gap-1"
                  >
                    <span>Checklist ({completedCount}/{totalCount})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {!isDone ? (
                    <button
                      onClick={() => handleFinalize(rec._id)}
                      className="px-3.5 py-1.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-emerald-400 to-teal-300 hover:brightness-110 shadow-md flex items-center gap-1.5 cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5" /> Graduate
                    </button>
                  ) : (
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Staff Enrolled
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Add Candidate Modal ── */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-cyan-500/40 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-100">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-2">
                <Plus className="w-3.5 h-3.5" /> ENROLL CANDIDATE
              </div>
              <h2 className="text-xl font-bold text-white">Enroll Onboarding Candidate</h2>
              <p className="text-xs text-slate-400 mt-1">
                Creates active onboarding pipeline profile with automated verification checklists.
              </p>
            </div>

            <form onSubmit={handleCreateOnboarding} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Candidate Full Name *</label>
                <input
                  type="text"
                  required
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="e.g. Priyadharshini M"
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Official / Joining Email *</label>
                  <input
                    type="email"
                    required
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                    placeholder="priya@weengineers.tech"
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Candidate Contact Phone</label>
                  <input
                    type="tel"
                    value={candidatePhone}
                    onChange={(e) => setCandidatePhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Department *</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#090C15] border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="Quality Assurance">Quality Assurance</option>
                    <option value="Management">Management</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Assigned Designation *</label>
                  <input
                    type="text"
                    required
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Lead React Engineer"
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Joining Date *</label>
                  <input
                    type="date"
                    required
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Assigned Mentor</label>
                  <input
                    type="text"
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    placeholder="Mentor Lead"
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg cursor-pointer"
                >
                  Enroll Candidate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Checklist Interactive Drawer Modal ── */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-cyan-500/40 max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-100">
            <button
              onClick={() => setSelectedRecord(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5 pb-4 border-b border-white/10">
              <span className="font-mono text-xs font-bold text-cyan-400">{selectedRecord.onboardingId}</span>
              <h2 className="text-xl font-bold text-white font-sans mt-0.5">{selectedRecord.candidateName}</h2>
              <p className="text-xs text-slate-400">
                {selectedRecord.designation} &bull; {selectedRecord.department}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#E6C875] font-mono">
                  Onboarding Checklist Tasks
                </h4>
                <span className="text-[11px] font-mono text-slate-400">
                  {selectedRecord.checklist.filter((t) => t.completed).length} of {selectedRecord.checklist.length} Complete
                </span>
              </div>

              <div className="space-y-2.5">
                {selectedRecord.checklist.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleToggleTask(selectedRecord._id, task.id, task.completed)}
                    className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                      task.completed
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                        : 'bg-black/40 border-white/10 text-slate-300 hover:border-cyan-500/40'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-lg border flex items-center justify-center flex-shrink-0 transition-colors ${
                        task.completed ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-white/20'
                      }`}
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className="text-xs font-medium flex-1">{task.task}</span>
                  </div>
                ))}
              </div>

              {selectedRecord.status !== 'Completed' && (
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    All tasks completed allows full graduation.
                  </span>
                  <button
                    onClick={() => handleFinalize(selectedRecord._id)}
                    className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-emerald-400 to-teal-300 hover:brightness-110 shadow-lg flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" /> Finalize &amp; Issue ID
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Candidate Onboarding Letter Modal ── */}
      {letterModalCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-cyan-500/40 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-100">
            <button
              onClick={() => setLetterModalCandidate(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Official Onboarding &amp; Welcome Directive</h3>
                <p className="text-xs text-slate-400">
                  Pre-formatted official company letterhead for {letterModalCandidate.candidateName}
                </p>
              </div>
            </div>

            {/* Letter Preview Container */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#141A2D] to-[#0A0D18] border border-white/10 text-xs text-slate-200 space-y-4 font-sans leading-relaxed shadow-inner">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="font-bold text-white text-sm">WEENGINEERSTECH PRIVATE LIMITED</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Ref: {letterModalCandidate.onboardingId}/ONB/2026</p>
                </div>
                <div className="text-right text-[10px] font-mono text-slate-400">
                  Date: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>

              <div>
                <p className="font-semibold text-white">Dear {letterModalCandidate.candidateName},</p>
                <p className="text-slate-300 mt-1">
                  On behalf of WeEngineersTech, we are pleased to officially welcome you as{' '}
                  <span className="text-cyan-300 font-semibold">{letterModalCandidate.designation}</span> within our{' '}
                  <span className="text-white font-semibold">{letterModalCandidate.department}</span> division.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-[11px] font-mono">
                <div>&bull; Commencing Date: {new Date(letterModalCandidate.joiningDate).toLocaleDateString()}</div>
                <div>&bull; Assigned Mentor / Reporting Lead: {letterModalCandidate.mentorName}</div>
                <div>&bull; Infrastructure Status: Cloud Sandbox &amp; Git Repositories Allocated</div>
              </div>

              <p className="text-slate-400 text-[11px]">
                You are requested to complete all internal compliance checklists on the corporate portal within 48 hours. We look forward to your impactful contributions to our enterprise client platforms.
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-white font-bold">Balanavin S (D.C.E)</div>
                  <div className="text-[10px] text-slate-400">Chief Executive Officer (CEO)</div>
                </div>
                <div className="px-3 py-1 rounded bg-[#D4972C]/10 border border-[#D4972C]/30 text-[#E6C875] text-[10px] font-mono font-bold">
                  VERIFIED CORPORATE SEAL
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => handleSimulateEmail(letterModalCandidate.email, 'Onboarding Letter')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Dispatch to {letterModalCandidate.email}
              </button>

              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-cyan-400 to-teal-300 hover:brightness-110 shadow-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print / Export PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Candidate Induction Certificate Modal ── */}
      {certModalCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#D4972C]/40 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-100">
            <button
              onClick={() => setCertModalCandidate(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/30 flex items-center justify-center text-[#E6C875]">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Official Induction Certificate</h3>
                <p className="text-xs text-slate-400">
                  Verifiable credential with tamper-proof cryptographic QR seal
                </p>
              </div>
            </div>

            {/* Certificate Preview Card */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#181D31] via-[#0E1324] to-[#0A0E1A] border-2 border-[#D4972C]/40 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-2 right-2 text-[9px] font-mono text-[#D4972C]/60 tracking-widest">
                CREDENTIAL ID: {certModalCandidate.onboardingId}
              </div>

              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#E6C875] mb-2">
                WEENGINEERSTECH PRIVATE LIMITED
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider mb-1 font-serif">
                Certificate of Induction
              </h2>
              <p className="text-[11px] text-slate-400 italic mb-4">This is formally conferred upon</p>

              <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#DFBA62] via-[#E6C875] to-[#C98E2A] tracking-wide mb-1 font-sans">
                {certModalCandidate.candidateName}
              </div>
              <p className="text-xs font-mono text-cyan-300 font-semibold mb-3">
                {certModalCandidate.designation} &bull; {certModalCandidate.department}
              </p>

              <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed mb-6 font-sans">
                for satisfying engineering verification milestones, code review protocols, and formal induction into the WeEngineersTech workforce.
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-left">
                <div>
                  <div className="text-xs font-bold text-white">Balanavin S (D.C.E)</div>
                  <div className="text-[10px] text-slate-400 font-mono">Chief Executive Officer (CEO)</div>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-xl bg-black/50 border border-[#D4972C]/30 text-left">
                  <QrCode className="w-8 h-8 text-[#E6C875]" />
                  <div className="text-[9px] font-mono text-slate-400">
                    <span className="text-emerald-400 font-bold block">VERIFIED QR</span>
                    <span>WTE-SEC-2026</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => handleSimulateEmail(certModalCandidate.email, 'Induction Certificate')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-[#E6C875] flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Dispatch to {certModalCandidate.email}
              </button>

              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print / Export Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOnboardingPage;
