import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../../components/ui/LogoBadge';
import {
  Clock,
  Calendar,
  CheckCircle2,
  FileText,
  FileCheck,
  Download,
  ExternalLink,
  Plus,
  X,
  AlertCircle,
  Briefcase,
  Building,
  UserCheck,
  Lock,
  ArrowRight,
  LogOut,
  Sparkles,
  ShieldCheck,
  User,
} from 'lucide-react';

export const EmployeePortalPage: React.FC = () => {
  const { user, login, logout, isAuthenticated } = useAuth();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Login form state (if not authenticated)
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Apply Leave Modal
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [submittingLeave, setSubmittingLeave] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.getEmployeePortalData();
      if (res.success && res.employee) {
        setData(res);
      } else {
        setData(null);
      }
    } catch (err) {
      console.error('Portal data error:', err);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setLoginError('Please provide both your Employee ID (or work email) and password.');
      return;
    }

    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await login({ email: identifier, password, requiredRole: 'employee' });
      if (res.success) {
        await fetchData();
      }
    } catch (err: any) {
      setLoginError(
        err.message || 'Invalid Employee ID or password. Please verify your credentials or contact HR.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleQuickFill = (empId: string, pwd: string) => {
    setIdentifier(empId);
    setPassword(pwd);
    setLoginError(null);
  };

  const handleCheckIn = async () => {
    if (!data?.employee) return;
    try {
      const res = await api.checkInAttendance({
        employeeId: data.employee.employeeId,
        employeeName: data.employee.fullName,
        workMode: 'Onsite',
      });
      if (res.success) {
        alert('Check-in logged successfully!');
        fetchData();
      }
    } catch (err: any) {
      alert(err.message || 'Error checking in');
    }
  };

  const handleCheckOut = async () => {
    if (!data?.employee) return;
    try {
      const res = await api.checkOutAttendance({
        employeeId: data.employee.employeeId,
      });
      if (res.success) {
        alert('Check-out recorded successfully!');
        fetchData();
      }
    } catch (err: any) {
      alert(err.message || 'Error checking out');
    }
  };

  const handleApplyLeave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data?.employee) return;
    setSubmittingLeave(true);
    try {
      const res = await api.submitLeaveRequest({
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
        fetchData();
        alert('Leave request submitted for managerial review.');
      }
    } catch (err: any) {
      alert(err.message || 'Error submitting leave request');
    } finally {
      setSubmittingLeave(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setData(null);
  };

  if (loading) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen bg-[#07080C] text-slate-100 flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-3 border-[#F59E0B] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs text-slate-400 font-medium font-mono">Authenticating employee session...</p>
      </div>
    );
  }

  // ── UNATHENTICATED / NO EMPLOYEE LOGGED IN: SHOW EMPLOYEE LOGIN GATE ──
  if (!user || !data?.employee) {
    return (
      <div className="min-h-screen bg-[#07080C] text-slate-100 flex flex-col justify-center items-center px-4 py-20 relative overflow-hidden select-none">
        {/* Ambient Glows */}
        <div className="pointer-events-none absolute top-1/4 left-1/3 w-[520px] h-[520px] bg-[#F59E0B]/12 rounded-full blur-[140px]" />
        <div className="pointer-events-none absolute bottom-1/4 right-1/3 w-[460px] h-[460px] bg-[#D97706]/10 rounded-full blur-[130px]" />

        <div className="relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10 border border-[#F59E0B]/30 bg-[#0E1322]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <div className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent shadow-[0_0_15px_#F59E0B]" />

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <LogoBadge variant="hero" linkTo="/" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#FCD34D] text-[11px] font-bold tracking-wider uppercase mb-2 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" /> EMPLOYEE WORKSPACE GATE
            </div>

            <h1 className="text-2xl font-black text-white tracking-tight font-sans">
              Staff &amp; Engineer Portal<span className="text-[#F59E0B]">.</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1.5 font-sans">
              Enter your assigned <strong>Employee ID</strong> (e.g. WTE-EMP-0001) or <strong>Official Work Email</strong> and Password.
            </p>
          </div>

          {loginError && (
            <div className="mb-5 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="flex-1 font-sans">{loginError}</div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-sans">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-300 mb-1.5 font-mono">
                Employee ID or Work Email
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. WTE-EMP-0001 or suresh@weengineers.tech"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all"
                  required
                />
                <UserCheck className="w-4 h-4 text-[#FCD34D] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-300 font-mono">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] text-[#FCD34D] hover:underline font-medium"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter employee password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all"
                  required
                />
                <Lock className="w-4 h-4 text-[#FCD34D] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full mt-2 py-3.5 px-4 rounded-xl font-extrabold uppercase tracking-wider text-xs text-black bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FCD34D] hover:brightness-110 shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loginLoading ? (
                <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In To My Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Previews */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#F59E0B]" /> Demo Profiles (Instant Fill):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('WTE-EMP-0001', 'Emp@WTE0001')}
                className="text-left p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/5 transition-all cursor-pointer group"
              >
                <div className="font-bold text-white text-[11px] group-hover:text-[#FCD34D] flex items-center justify-between">
                  <span>Suresh R</span>
                  <span className="font-mono text-[9px] text-[#F59E0B]">WTE-EMP-0001</span>
                </div>
                <div className="text-[10px] text-slate-400 truncate">Principal Systems Architect</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('WTE-EMP-0002', 'Emp@WTE0002')}
                className="text-left p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/5 transition-all cursor-pointer group"
              >
                <div className="font-bold text-white text-[11px] group-hover:text-[#FCD34D] flex items-center justify-between">
                  <span>Aditi Sharma</span>
                  <span className="font-mono text-[9px] text-[#F59E0B]">WTE-EMP-0002</span>
                </div>
                <div className="text-[10px] text-slate-400 truncate">Senior Full-Stack Engineer</div>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link to="/" className="text-[11px] text-slate-400 hover:text-[#FCD34D] transition-colors">
              &larr; Return to Public Corporate Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── AUTHENTICATED EMPLOYEE DASHBOARD ──
  const employee = data.employee;
  const attendance = data.attendanceToday;

  return (
    <div className="pt-28 pb-24 bg-[#07080C] text-slate-100 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Profile Banner */}
        <div className="bg-[#0E1322] rounded-3xl border border-[#F59E0B]/30 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 backdrop-blur-xl relative overflow-hidden">
          <div className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent" />

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFD680] to-[#C98B23] text-black font-black text-2xl flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              {employee.fullName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[#F59E0B]/10 text-[#FCD34D] border border-[#F59E0B]/30 font-bold">
                  {employee.employeeId}
                </span>
                <span className="text-xs text-slate-400 font-medium">{employee.workLocation} &bull; {employee.employmentType || 'Full-Time'}</span>
              </div>
              <h1 className="text-2xl font-black text-white mt-1 font-sans">{employee.fullName}</h1>
              <p className="text-xs text-slate-400 font-sans">
                {employee.designation} &bull; <strong className="text-slate-200">{employee.department}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
            {/* Daily Attendance Widget */}
            <div className="bg-[#080B14] rounded-2xl p-4 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto shadow-inner">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">
                  Today's Attendance
                </span>
                <div className="text-xs font-semibold text-white mt-0.5 font-mono">
                  {attendance?.checkInTime ? (
                    <span className="text-emerald-400 font-bold">
                      In: {new Date(attendance.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  ) : (
                    <span className="text-slate-500">Not checked in</span>
                  )}
                  {attendance?.checkOutTime && (
                    <span className="text-slate-400 ml-2">
                      | Out: {new Date(attendance.checkOutTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {!attendance?.checkInTime ? (
                  <button
                    onClick={handleCheckIn}
                    className="py-2 px-5 rounded-full text-xs font-black tracking-wider text-black bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FCD34D] hover:brightness-110 shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all cursor-pointer uppercase"
                  >
                    CHECK IN
                  </button>
                ) : !attendance?.checkOutTime ? (
                  <button
                    onClick={handleCheckOut}
                    className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-xs cursor-pointer border border-white/10 shadow-sm transition-all uppercase"
                  >
                    CHECK OUT
                  </button>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                    Completed
                  </span>
                )}
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={handleSignOut}
              className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-[#F59E0B]/40 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold"
              title="Sign Out from Employee Portal"
            >
              <LogOut className="w-4 h-4 text-[#F59E0B]" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Two Columns: My Tasks & Leaves */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Tasks */}
          <div className="bg-[#0E1322] rounded-3xl border border-white/10 p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-sans">
                <Briefcase className="w-4 h-4 text-[#F59E0B]" /> Assigned Sprint Tasks ({data?.tasks?.length || 0})
              </h2>
            </div>

            <div className="space-y-3">
              {(!data?.tasks || data.tasks.length === 0) ? (
                <p className="text-xs text-slate-500 py-6 text-center italic">No pending tasks assigned to {employee.employeeId}.</p>
              ) : (
                data.tasks.map((task: any) => (
                  <div key={task._id} className="p-3.5 bg-[#080B14] rounded-2xl border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#FCD34D] font-bold">{task.taskId}</span>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                          task.status === 'Completed'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-white">{task.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{task.description}</p>
                    {task.dueDate && (
                      <div className="text-[10px] text-slate-500 pt-1 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-[#F59E0B]" />
                        Due: {new Date(task.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Leaves & Applications */}
          <div className="bg-[#0E1322] rounded-3xl border border-white/10 p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-sans">
                <Calendar className="w-4 h-4 text-[#F59E0B]" /> Time Off &amp; Leaves
              </h2>
              <button
                onClick={() => setIsLeaveModalOpen(true)}
                className="py-1.5 px-4 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#D97706] to-[#F59E0B] hover:brightness-110 flex items-center gap-1 cursor-pointer transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] uppercase"
              >
                <Plus className="w-3.5 h-3.5" /> Apply Leave
              </button>
            </div>

            <div className="space-y-3">
              {(!data?.leaves || data.leaves.length === 0) ? (
                <p className="text-xs text-slate-500 py-6 text-center italic">No leave history recorded.</p>
              ) : (
                data.leaves.map((leave: any) => (
                  <div key={leave._id} className="p-3.5 bg-[#080B14] rounded-2xl border border-white/10 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs">{leave.leaveType}</span>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                          leave.status === 'Approved'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                            : leave.status === 'Rejected'
                            ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                            : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {leave.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {new Date(leave.startDate).toLocaleDateString()} &rarr; {new Date(leave.endDate).toLocaleDateString()}
                    </p>
                    {leave.reason && <p className="text-[11px] text-slate-500 italic mt-1 font-sans">"{leave.reason}"</p>}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Issued Documents & Letters */}
        <div className="bg-[#0E1322] rounded-3xl border border-white/10 p-6 sm:p-7 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h2 className="text-base font-bold text-white flex items-center gap-2 font-sans">
              <FileText className="w-4 h-4 text-[#F59E0B]" /> Official Letters &amp; Documents ({data?.documents?.length || 0})
            </h2>
          </div>

          {(!data?.documents || data.documents.length === 0) ? (
            <p className="text-xs text-slate-500 py-6 text-center italic">No letters issued to this profile yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.documents.map((doc: any) => (
                <div key={doc._id} className="p-4 bg-[#080B14] rounded-2xl border border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[9px] text-[#FCD34D] block uppercase">{doc.documentNumber}</span>
                    <h4 className="text-xs font-bold text-white mt-0.5">{doc.title}</h4>
                    <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">
                      Issued: {new Date(doc.issueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <a
                    href={`/api/v1/admin/documents/${doc._id}/download`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-[#F59E0B]/10 hover:border-[#F59E0B]/40 border border-white/10 text-[#FCD34D] transition-colors"
                    title="Download Letter PDF"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Verified Certificates */}
        <div className="bg-[#0E1322] rounded-3xl border border-white/10 p-6 sm:p-7 shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h2 className="text-base font-bold text-white flex items-center gap-2 font-sans">
              <FileCheck className="w-4 h-4 text-[#F59E0B]" /> Verified Certifications &amp; Credentials ({data?.certificates?.length || 0})
            </h2>
          </div>

          {(!data?.certificates || data.certificates.length === 0) ? (
            <p className="text-xs text-slate-500 py-6 text-center italic">No certificates issued under this email.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.certificates.map((cert: any) => (
                <div key={cert._id} className="p-4 bg-[#080B14] rounded-2xl border border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[9px] text-[#FCD34D] block uppercase">{cert.certificateId}</span>
                    <h4 className="text-xs font-bold text-white mt-0.5">{cert.title}</h4>
                    <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">
                      Domain: {cert.domain} &bull; Issued: {new Date(cert.issueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/verify-certificate/${cert.certificateId}`}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 transition-colors"
                      title="Public QR Verification"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <a
                      href={`/api/v1/public/verify-certificate/${cert.certificateId}/pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-[#F59E0B]/10 hover:bg-[#F59E0B]/20 border border-[#F59E0B]/30 text-[#FCD34D] transition-colors"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Apply Leave Modal */}
      {isLeaveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-[#0E1322] rounded-3xl max-w-md w-full p-6 border border-[#F59E0B]/30 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-bold text-white text-sm">Apply for Leave Request</h3>
              <button onClick={() => setIsLeaveModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleApplyLeave} className="space-y-3 text-xs font-sans">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-300 mb-1 font-mono">Leave Type</label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white"
                >
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Earned Leave">Earned Leave</option>
                  <option value="Bereavement Leave">Bereavement Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-300 mb-1 font-mono">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-300 mb-1 font-mono">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-300 mb-1 font-mono">Reason for Leave</label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Provide brief context for managerial approval"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-500"
                  required
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLeaveModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingLeave}
                  className="px-5 py-2 rounded-xl font-bold text-black bg-gradient-to-r from-[#D97706] to-[#F59E0B] hover:brightness-110 text-xs shadow-md"
                >
                  {submittingLeave ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default EmployeePortalPage;
