import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  UserCheck,
  Layers,
  CheckCircle2,
  Clock,
  Calendar,
  FileText,
  FileCheck,
  Download,
  AlertCircle,
  Briefcase,
  Users,
  ChevronRight,
  TrendingUp,
  Percent,
  Plus,
  Send,
  MessageSquare,
  Sparkles,
  MapPin,
  X,
} from 'lucide-react';

interface EmployeeDashboardProps {
  initialTab?: 'dashboard' | 'projects' | 'tasks' | 'deadlines' | 'documents' | 'notifications' | 'profile';
}

export const EmployeeDashboardPage: React.FC<EmployeeDashboardProps> = ({ initialTab = 'dashboard' }) => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(initialTab);

  // Leave Modal State
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [submittingLeave, setSubmittingLeave] = useState(false);

  // Task Comment Modal State
  const [commentTaskId, setCommentTaskId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  // Attendance Status
  const [checkingAttendance, setCheckingAttendance] = useState(false);

  const fetchPortalData = async () => {
    try {
      const res = await api.getEmployeePortalData();
      if (res.success && res.employee) {
        setData(res);
      }
    } catch (err) {
      console.error('Failed to load employee portal data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortalData();
  }, []);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const handleTaskStatusChange = async (taskId: string, newStatus: string) => {
    try {
      const res = await api.updateTaskStatus(taskId, newStatus);
      if (res.success) {
        await fetchPortalData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update task status');
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentTaskId || !commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const res = await api.addTaskComment(commentTaskId, commentText.trim());
      if (res.success) {
        setCommentTaskId(null);
        setCommentText('');
        await fetchPortalData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to add progress comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleCheckIn = async () => {
    if (!data?.employee) return;
    setCheckingAttendance(true);
    try {
      const res = await api.employeeCheckIn({
        employeeId: data.employee.employeeId,
        employeeName: data.employee.fullName,
        workMode: data.employee.workLocation || 'Hybrid',
      });
      if (res.success) {
        await fetchPortalData();
      }
    } catch (err: any) {
      alert(err.message || 'Check-in failed');
    } finally {
      setCheckingAttendance(false);
    }
  };

  const handleCheckOut = async () => {
    if (!data?.employee) return;
    setCheckingAttendance(true);
    try {
      const res = await api.employeeCheckOut({
        employeeId: data.employee.employeeId,
      });
      if (res.success) {
        await fetchPortalData();
      }
    } catch (err: any) {
      alert(err.message || 'Check-out failed');
    } finally {
      setCheckingAttendance(false);
    }
  };

  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data?.employee) return;

    setSubmittingLeave(true);
    try {
      const res = await api.submitEmployeeLeave({
        employeeId: data.employee.employeeId,
        employeeName: data.employee.fullName,
        department: data.employee.department,
        leaveType,
        startDate,
        endDate,
        reason,
      });

      if (res.success) {
        setIsLeaveModalOpen(false);
        setReason('');
        setStartDate('');
        setEndDate('');
        await fetchPortalData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to submit leave request');
    } finally {
      setSubmittingLeave(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[50vh] text-slate-400">
        <div className="w-8 h-8 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin mr-3" />
        <span>Synchronizing staff portal & active sprint tasks...</span>
      </div>
    );
  }

  if (!data?.employee) {
    return (
      <div className="p-8 text-center text-slate-400 space-y-3">
        <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
        <h2 className="text-lg font-bold text-white">No Linked Employee Record</h2>
        <p className="text-xs max-w-md mx-auto">
          Your credentials are authenticated, but no active Employee record matches your email. Please contact Human Resources or the Administrator.
        </p>
      </div>
    );
  }

  const emp = data.employee;
  const tasks: any[] = data.tasks || [];
  const projects: any[] = data.projects || [];
  const leaves: any[] = data.leaves || [];
  const documents: any[] = data.documents || [];
  const certificates: any[] = data.certificates || [];
  const attendanceToday = data.attendanceToday;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'In Progress').length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Top Welcome Card */}
      <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-3xl border border-white/[0.08] shadow-2xl relative overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg border border-white/20">
              {emp.fullName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-bold">
                  {emp.employeeId}
                </span>
                <span className="text-xs text-slate-400 font-mono">&bull; {emp.department}</span>
              </div>
              <h1 className="text-2xl font-black text-white tracking-tight mt-0.5">
                Welcome back, {emp.fullName}
              </h1>
              <p className="text-xs text-slate-400">
                {emp.designation} &bull; Work Mode: <span className="text-slate-200 font-semibold">{emp.workLocation || 'Hybrid'}</span>
              </p>
            </div>
          </div>

          {/* Attendance Action Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {!attendanceToday?.checkInTime ? (
              <button
                onClick={handleCheckIn}
                disabled={checkingAttendance}
                className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <Clock className="w-4 h-4" />
                {checkingAttendance ? 'Logging...' : 'Clock In / Check-In'}
              </button>
            ) : !attendanceToday?.checkOutTime ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-400 font-mono font-semibold px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  Clocked In: {new Date(attendanceToday.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <button
                  onClick={handleCheckOut}
                  disabled={checkingAttendance}
                  className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-bold text-xs transition-all cursor-pointer flex items-center gap-2"
                >
                  <Clock className="w-4 h-4" />
                  Clock Out
                </button>
              </div>
            ) : (
              <span className="text-xs text-slate-400 font-mono px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                Shift Completed Today ({new Date(attendanceToday.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(attendanceToday.checkOutTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
              </span>
            )}

            <button
              onClick={() => setIsLeaveModalOpen(true)}
              className="py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#E6C875] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4" /> Request Leave
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1">
            Assigned Projects
          </span>
          <div className="text-2xl font-black text-white">{projects.length}</div>
          <span className="text-[11px] text-cyan-400 mt-1 block font-semibold">Active team assignments</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-emerald-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 block mb-1">
            Sprint Completion
          </span>
          <div className="text-2xl font-black text-emerald-300">{progressPercent}%</div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {completedTasks} of {totalTasks} tasks finished
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-amber-400 block mb-1">
            Active Deliverables
          </span>
          <div className="text-2xl font-black text-amber-300">{inProgressTasks}</div>
          <span className="text-[11px] text-slate-400 mt-1 block">{pendingTasks} total pending</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-[#E6C875] block mb-1">
            Verified Documents
          </span>
          <div className="text-2xl font-black text-white">{documents.length + certificates.length}</div>
          <span className="text-[11px] text-[#E6C875] mt-1 block font-semibold">Letters & Credentials</span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto pb-px">
        {[
          { id: 'dashboard', label: 'Overview Deck', icon: UserCheck },
          { id: 'projects', label: `My Projects (${projects.length})`, icon: Layers },
          { id: 'tasks', label: `My Tasks (${tasks.length})`, icon: CheckCircle2 },
          { id: 'deadlines', label: 'Timeline & Deadlines', icon: Calendar },
          { id: 'documents', label: `Documents (${documents.length + certificates.length})`, icon: FileText },
          { id: 'profile', label: 'Profile & Leave Records', icon: Briefcase },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-emerald-400 text-emerald-300'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab: Overview & Tasks */}
      {(activeTab === 'dashboard' || activeTab === 'tasks') && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Assigned Sprint Deliverables & Tasks
            </h2>
            <span className="text-xs text-slate-400 font-mono">
              Update status & log progress comments
            </span>
          </div>

          <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                  <tr>
                    <th className="py-3 px-4">Task ID</th>
                    <th className="py-3 px-4">Title & Description</th>
                    <th className="py-3 px-4">Project</th>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Deadline</th>
                    <th className="py-3 px-4">My Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {tasks.length > 0 ? (
                    tasks.map((t) => (
                      <tr key={t._id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-cyan-300">{t.taskId}</td>
                        <td className="py-3 px-4 max-w-sm">
                          <div className="font-bold text-white">{t.title}</div>
                          <div className="text-[11px] text-slate-400 truncate">{t.description}</div>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-200">{t.projectTitle}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              t.priority === 'Critical' || t.priority === 'High'
                                ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                                : 'bg-white/5 text-slate-300 border border-white/10'
                            }`}
                          >
                            {t.priority}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-400">
                          {t.dueDate ? new Date(t.dueDate).toLocaleDateString('en-IN') : 'Open'}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={t.status}
                            onChange={(e) => handleTaskStatusChange(t._id, e.target.value)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold outline-none cursor-pointer border ${
                              t.status === 'Completed'
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : t.status === 'In Progress'
                                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                                : t.status === 'Under Review' || t.status === 'In Review'
                                ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                : 'bg-[#121626] text-slate-300 border-white/10'
                            }`}
                          >
                            <option value="To Do">To Do</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Under Review">Submit for Review</option>
                            <option value="Completed">Completed</option>
                            <option value="Blocked">Blocked</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => setCommentTaskId(t._id)}
                            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 font-semibold text-xs inline-flex items-center gap-1 cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3" /> Log Progress ({t.comments?.length || 0})
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        No tasks currently assigned to you. Enjoy your sprint!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab: My Projects */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" /> My Assigned Project Engagements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.length > 0 ? (
              projects.map((proj) => {
                const myAssignment = (proj.teamMembers || []).find(
                  (m: any) =>
                    m.email?.toLowerCase() === emp.officialEmail.toLowerCase() ||
                    m.employeeId?.toString() === emp._id.toString()
                );

                return (
                  <div
                    key={proj._id}
                    className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3.5 hover:border-cyan-500/40 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300 font-bold">
                          {proj.projectId || 'PRJ'} &bull; {proj.category}
                        </span>
                        <h3 className="font-bold text-white text-base mt-1.5">{proj.title}</h3>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                        {proj.healthStatus || 'On Track'}
                      </span>
                    </div>

                    {/* My Assigned Role */}
                    <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1">
                      <div className="flex justify-between text-slate-400">
                        <span>My Assigned Role:</span>
                        <span className="font-bold text-[#E6C875]">{myAssignment?.role || 'Engineer'}</span>
                      </div>
                      {myAssignment?.responsibilities && (
                        <p className="text-[11px] text-slate-300 italic">
                          "{myAssignment.responsibilities}"
                        </p>
                      )}
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-400">Project Progress</span>
                        <span className="font-bold text-white font-mono">{proj.progress || 0}%</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/[0.08]">
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full"
                          style={{ width: `${proj.progress || 0}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                      <span className="text-slate-400">
                        Manager: <strong className="text-white">{proj.projectManager || 'Lead'}</strong>
                      </span>
                      <span className="text-slate-400 font-mono">
                        Target: {proj.targetDate ? new Date(proj.targetDate).toLocaleDateString('en-IN') : 'Open'}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full p-12 text-center text-slate-500 bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08]">
                No projects assigned currently. You will be notified when allocated.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Deadlines */}
      {activeTab === 'deadlines' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#E6C875]" /> Sprint Timeline & Milestones
          </h2>

          <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-4">
            {tasks
              .filter((t) => t.dueDate)
              .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
              .map((t, idx) => {
                const isOverdue = new Date(t.dueDate).getTime() < new Date().getTime() && t.status !== 'Completed';
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border flex items-center justify-between gap-4 ${
                      isOverdue
                        ? 'bg-rose-500/[0.05] border-rose-500/30'
                        : t.status === 'Completed'
                        ? 'bg-emerald-500/[0.05] border-emerald-500/20'
                        : 'bg-white/[0.02] border-white/[0.08]'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] text-cyan-400 font-bold block">{t.taskId} &bull; {t.projectTitle}</span>
                      <h4 className="font-bold text-white text-sm">{t.title}</h4>
                      <span className="text-xs text-slate-400">{t.description}</span>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className={`font-mono text-xs font-bold ${isOverdue ? 'text-rose-400' : 'text-white'}`}>
                        {new Date(t.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold inline-block mt-1 ${
                          t.status === 'Completed'
                            ? 'bg-emerald-500/10 text-emerald-300'
                            : isOverdue
                            ? 'bg-rose-500/15 text-rose-300'
                            : 'bg-cyan-500/10 text-cyan-300'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Tab: Documents & Certificates */}
      {activeTab === 'documents' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#E6C875]" /> Official Documents & Certifications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert: any) => (
              <div
                key={cert._id}
                className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3"
              >
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#D4972C]/15 text-[#E6C875] border border-[#D4972C]/30">
                  {cert.type || 'Certificate of Excellence'}
                </span>
                <h4 className="font-bold text-white text-sm">{cert.title || 'Official Credential'}</h4>
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                  <span className="text-slate-400 text-[11px] font-mono">{cert.certificateId}</span>
                  <a
                    href={api.getCertificateDownloadUrl(cert.certificateId)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 font-bold inline-flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" /> Download
                  </a>
                </div>
              </div>
            ))}

            {documents.map((doc: any) => (
              <div
                key={doc._id}
                className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3"
              >
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  {doc.documentType || 'Official Letter'}
                </span>
                <h4 className="font-bold text-white text-sm">{doc.title}</h4>
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                  <span className="text-slate-400 text-[11px] font-mono">{doc.documentId}</span>
                  <a
                    href={api.getDocumentDownloadUrl(doc._id)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 font-bold inline-flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" /> Download PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Profile & Leave Records */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" /> Personal Employment Record
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-white/[0.04] pb-2">
                <span className="text-slate-400">Employee ID:</span>
                <span className="font-mono font-bold text-white">{emp.employeeId}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-2">
                <span className="text-slate-400">Department:</span>
                <span className="font-semibold text-white">{emp.department}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-2">
                <span className="text-slate-400">Official Email:</span>
                <span className="font-semibold text-white">{emp.officialEmail}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-2">
                <span className="text-slate-400">Contact Phone:</span>
                <span className="font-semibold text-white">{emp.phone}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.04] pb-2">
                <span className="text-slate-400">Joining Date:</span>
                <span className="font-semibold text-white">
                  {new Date(emp.joiningDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-1.5">Registered Technical Competencies:</span>
                <div className="flex flex-wrap gap-1">
                  {(emp.skills || []).map((sk: string) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300 text-[10px] font-mono"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#E6C875]" /> Leave Request History
              </h3>
              <button
                onClick={() => setIsLeaveModalOpen(true)}
                className="text-xs text-[#E6C875] hover:underline font-bold"
              >
                + Request Leave
              </button>
            </div>

            <div className="space-y-3">
              {leaves.length > 0 ? (
                leaves.map((l: any) => (
                  <div
                    key={l._id}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-white">{l.leaveType}</div>
                      <div className="text-[11px] text-slate-400">
                        {new Date(l.startDate).toLocaleDateString('en-IN')} - {new Date(l.endDate).toLocaleDateString('en-IN')} ({l.totalDays} day)
                      </div>
                      <div className="text-[10px] text-slate-500 italic mt-0.5">"{l.reason}"</div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        l.status === 'Approved'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                          : l.status === 'Rejected'
                          ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {l.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No leave requests logged this calendar year.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Task Comment Modal */}
      {commentTaskId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setCommentTaskId(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Log Task Progress & Notes</h3>
            <p className="text-xs text-slate-400 mb-4">
              Add commit references, blocker notes, or deliverable updates.
            </p>

            <form onSubmit={handleAddComment} className="space-y-3.5 text-xs">
              <div>
                <textarea
                  rows={4}
                  required
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="e.g. Completed initial API validation; pending QA verification."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCommentTaskId(null)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingComment}
                  className="btn-primary py-2 px-5 font-bold cursor-pointer"
                >
                  {submittingComment ? 'Logging...' : 'Post Progress Comment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Apply Leave Modal */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsLeaveModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Submit Leave Application</h3>
            <p className="text-xs text-slate-400 mb-4">Formal time-off request to HR.</p>

            <form onSubmit={handleApplyLeave} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Leave Type *</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                >
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Privilege Leave">Privilege Leave</option>
                  <option value="Maternity / Paternity">Maternity / Paternity</option>
                  <option value="Unpaid Leave">Unpaid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">End Date *</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Reason *</label>
                <textarea
                  rows={2}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Reason for requested time off..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsLeaveModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingLeave}
                  className="btn-primary py-2 px-5 font-bold cursor-pointer"
                >
                  {submittingLeave ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

