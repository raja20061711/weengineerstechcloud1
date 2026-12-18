import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { PlatformMetrics, CompanySettingsData } from '../../types';
import {
  FolderGit2,
  Inbox,
  ArrowRight,
  Clock,
  Users,
  Briefcase,
  FileText,
  FileCheck,
  Save,
  Activity,
  UserCheck,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [metrics, setMetrics] = useState<PlatformMetrics | null>(null);
  const [settings, setSettings] = useState<CompanySettingsData | null>(null);
  const [onboardingList, setOnboardingList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [statsRes, metricsRes, settingsRes, onbRes] = await Promise.all([
          api.getAdminDashboardStats().catch(() => ({ success: false, stats: null })),
          api.getPlatformMetrics().catch(() => ({ success: false, metrics: null })),
          api.getAdminSettings().catch(() => ({ success: false, settings: null })),
          api.getOnboardingRecordsAdmin().catch(() => ({ success: false, records: [] })),
        ]);
        if (statsRes?.success && statsRes.stats) setStats(statsRes.stats);
        if (metricsRes?.success && metricsRes.metrics) setMetrics(metricsRes.metrics);
        if (settingsRes?.success && settingsRes.settings) setSettings(settingsRes.settings);
        if (onbRes?.success && Array.isArray(onbRes.records)) setOnboardingList(onbRes.records);
      } catch (err) {
        console.error('Failed to load dashboard metrics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);

  const handleSavePublicStats = async () => {
    if (!settings) return;
    setSavingSettings(true);
    setSaveSuccessMsg('');
    try {
      await api.updateAdminSettings(settings);
      setSaveSuccessMsg('Homepage metrics updated successfully.');
      setTimeout(() => setSaveSuccessMsg(''), 4000);
    } catch (err: any) {
      alert(err.message || 'Error updating metrics');
    } finally {
      setSavingSettings(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center space-y-3">
        <div className="w-9 h-9 border-2 border-[#D4972C] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400 font-mono">Loading workspace overview...</p>
      </div>
    );
  }

  const totalEmployees = metrics?.totalEmployees ?? stats?.teamMembers?.total ?? 0;
  const totalProjects = stats?.projects?.total ?? ((metrics?.activeProjects || 0) + (metrics?.completedProjects || 0));
  const pendingTasks = stats?.tasks?.pending ?? stats?.projects?.active ?? 0;
  const totalEnquiries = stats?.enquiries?.total ?? metrics?.newEnquiries ?? 0;
  const openTickets = stats?.supportTickets?.open ?? 0;

  return (
    <div className="space-y-7 text-slate-100 max-w-7xl mx-auto">
      {/* ── Clean Executive Header ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-sans">
            {getGreeting()}, <span className="text-[#E6C875]">Administrator</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Overview of workforce, projects, client inquiries, certificates, and onboarding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/certificates"
            className="px-4 py-2 rounded-xl text-xs font-bold text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <FileCheck className="w-4 h-4" /> Certificates
          </Link>
          <Link
            to="/admin/documents"
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-200 bg-white/5 border border-white/10 hover:border-[#D4972C]/40 hover:text-[#E6C875] flex items-center gap-2 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#E6C875]" /> Letters &amp; Docs
          </Link>
          <Link
            to="/admin/enquiries"
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-200 bg-white/5 border border-white/10 hover:border-[#D4972C]/40 hover:text-[#E6C875] flex items-center gap-2 transition-all cursor-pointer"
          >
            <Inbox className="w-4 h-4 text-[#E6C875]" /> Inquiries
          </Link>
        </div>
      </div>

      {/* ── 4 Real-Database KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/admin/employees"
          className="rounded-2xl p-5 border border-white/10 bg-[#0E1322]/90 hover:border-[#D4972C]/45 transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Team &amp; Employees
            </span>
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/25 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-mono text-white">{totalEmployees}</div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-sky-400 font-semibold">
            <span>View Directory</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        <Link
          to="/admin/projects"
          className="rounded-2xl p-5 border border-white/10 bg-[#0E1322]/90 hover:border-[#D4972C]/45 transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Projects
            </span>
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold font-mono text-white">{totalProjects}</span>
            <span className="text-[10px] font-mono text-amber-300">{pendingTasks} pending tasks</span>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-cyan-400 font-semibold">
            <span>Manage Projects</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        <Link
          to="/admin/enquiries"
          className="rounded-2xl p-5 border border-white/10 bg-[#0E1322]/90 hover:border-[#D4972C]/45 transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Client Inquiries
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 flex items-center justify-center">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-mono text-white">{totalEnquiries}</div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-indigo-400 font-semibold">
            <span>Review Inquiries</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        <Link
          to="/admin/support"
          className="rounded-2xl p-5 border border-white/10 bg-[#0E1322]/90 hover:border-[#D4972C]/45 transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Open Support Tickets
            </span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/25 flex items-center justify-center">
              <HelpCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-mono text-white">{openTickets}</div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-rose-400 font-semibold">
            <span>View Tickets</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>
      </div>

      {/* ── Core Shortcuts + Active Onboarding ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl p-5 bg-[#0E1322]/90 border border-white/10 space-y-3">
          <h2 className="text-sm font-bold text-white font-sans">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/admin/certificates"
              className="p-3.5 rounded-xl bg-black/35 border border-white/10 hover:border-[#D4972C]/50 transition-all flex items-center gap-3"
            >
              <FileCheck className="w-5 h-5 text-[#E6C875] flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">Issue Certificate</div>
                <div className="text-[10px] text-slate-400 truncate">QR &amp; PDF registry</div>
              </div>
            </Link>

            <Link
              to="/admin/documents"
              className="p-3.5 rounded-xl bg-black/35 border border-white/10 hover:border-[#D4972C]/50 transition-all flex items-center gap-3"
            >
              <FileText className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">Generate Letter</div>
                <div className="text-[10px] text-slate-400 truncate">Offer &amp; joining docs</div>
              </div>
            </Link>

            <Link
              to="/admin/onboarding"
              className="p-3.5 rounded-xl bg-black/35 border border-white/10 hover:border-[#D4972C]/50 transition-all flex items-center gap-3"
            >
              <UserCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">Onboarding</div>
                <div className="text-[10px] text-slate-400 truncate">Candidate checklist</div>
              </div>
            </Link>

            <Link
              to="/admin/tasks"
              className="p-3.5 rounded-xl bg-black/35 border border-white/10 hover:border-[#D4972C]/50 transition-all flex items-center gap-3"
            >
              <FolderGit2 className="w-5 h-5 text-indigo-400 flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">Tasks Board</div>
                <div className="text-[10px] text-slate-400 truncate">Active deliverables</div>
              </div>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl p-5 bg-[#0E1322]/90 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white font-sans flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#E6C875]" />
              Onboarding Pipeline ({onboardingList.length} Active)
            </h2>
            <Link to="/admin/onboarding" className="text-xs font-semibold text-[#E6C875] hover:underline flex items-center gap-1">
              Manage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {onboardingList.length === 0 ? (
            <div className="p-6 rounded-xl bg-black/30 border border-white/5 text-center text-xs text-slate-400">
              No active onboarding candidates right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {onboardingList.slice(0, 4).map((cand: any) => {
                const completedCount = cand.checklist?.filter((t: any) => t.completed)?.length || 0;
                const totalCount = cand.checklist?.length || 5;
                const progress = Math.round((completedCount / totalCount) * 100);
                return (
                  <Link
                    key={cand._id || cand.onboardingId}
                    to="/admin/onboarding"
                    className="p-3.5 rounded-xl bg-black/35 border border-white/10 hover:border-[#D4972C]/40 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-[#E6C875]">{cand.onboardingId}</span>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">{progress}%</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white truncate">{cand.candidateName}</div>
                      <div className="text-[10px] text-slate-400 truncate">{cand.designation}</div>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#D4972C] to-[#E6C875] rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── Live Homepage Counters Editor ── */}
      <div className="bg-[#0E1322]/90 rounded-2xl border border-[#D4972C]/25 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#E6C875]" />
              <h2 className="text-sm font-bold text-white font-sans">
                Homepage Public Counters
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 font-sans">
              Update the live stats shown on the public homepage.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {saveSuccessMsg && (
              <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {saveSuccessMsg}
              </span>
            )}
            <button
              onClick={handleSavePublicStats}
              disabled={savingSettings}
              className="px-4 py-2 rounded-xl text-xs font-bold text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              {savingSettings ? 'Saving...' : 'Save Counters'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#090C16]/80 rounded-xl p-4 border border-white/[0.08] space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Years Experience
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                value={settings?.stats?.yearsExperience ?? 1}
                onChange={(e) =>
                  settings &&
                  setSettings({
                    ...settings,
                    stats: {
                      yearsExperience: Number(e.target.value) || 0,
                      expertsCount: settings.stats?.expertsCount ?? 15,
                      projectsDelivered: settings.stats?.projectsDelivered ?? 5,
                      clientSatisfaction: settings.stats?.clientSatisfaction ?? 95,
                    },
                  })
                }
                className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white font-mono font-bold text-lg focus:outline-none focus:border-[#D4972C]"
              />
              <span className="text-sm text-[#E6C875] font-bold">+</span>
            </div>
          </div>

          <div className="bg-[#090C16]/80 rounded-xl p-4 border border-white/[0.08] space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Expert Professionals
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                value={settings?.stats?.expertsCount ?? 15}
                onChange={(e) =>
                  settings &&
                  setSettings({
                    ...settings,
                    stats: {
                      yearsExperience: settings.stats?.yearsExperience ?? 1,
                      expertsCount: Number(e.target.value) || 0,
                      projectsDelivered: settings.stats?.projectsDelivered ?? 5,
                      clientSatisfaction: settings.stats?.clientSatisfaction ?? 95,
                    },
                  })
                }
                className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white font-mono font-bold text-lg focus:outline-none focus:border-[#D4972C]"
              />
              <span className="text-sm text-[#E6C875] font-bold">+</span>
            </div>
          </div>

          <div className="bg-[#090C16]/80 rounded-xl p-4 border border-white/[0.08] space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Projects Delivered
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                value={settings?.stats?.projectsDelivered ?? 5}
                onChange={(e) =>
                  settings &&
                  setSettings({
                    ...settings,
                    stats: {
                      yearsExperience: settings.stats?.yearsExperience ?? 1,
                      expertsCount: settings.stats?.expertsCount ?? 15,
                      projectsDelivered: Number(e.target.value) || 0,
                      clientSatisfaction: settings.stats?.clientSatisfaction ?? 95,
                    },
                  })
                }
                className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white font-mono font-bold text-lg focus:outline-none focus:border-[#D4972C]"
              />
              <span className="text-sm text-[#E6C875] font-bold">+</span>
            </div>
          </div>

          <div className="bg-[#090C16]/80 rounded-xl p-4 border border-white/[0.08] space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Client Satisfaction
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="100"
                value={settings?.stats?.clientSatisfaction ?? 95}
                onChange={(e) =>
                  settings &&
                  setSettings({
                    ...settings,
                    stats: {
                      yearsExperience: settings.stats?.yearsExperience ?? 1,
                      expertsCount: settings.stats?.expertsCount ?? 15,
                      projectsDelivered: settings.stats?.projectsDelivered ?? 5,
                      clientSatisfaction: Number(e.target.value) || 0,
                    },
                  })
                }
                className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white font-mono font-bold text-lg focus:outline-none focus:border-[#D4972C]"
              />
              <span className="text-sm text-[#E6C875] font-bold">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
