import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../../components/ui/LogoBadge';
import {
  BadgeCheck,
  Lock,
  ArrowRight,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  UserCheck,
  Building,
  KeyRound,
} from 'lucide-react';

export const EmployeeLoginPage: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError('Please provide both your Employee ID (or official work email) and password.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await login({ email: identifier, password, requiredRole: 'employee' });
      if (res.success) {
        navigate('/employee/dashboard');
      }
    } catch (err: any) {
      setError(
        err.message || 'Invalid Employee ID or password. Please verify your credentials or contact HR.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (empId: string, pwd: string) => {
    setIdentifier(empId);
    setPassword(pwd);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#07080C] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden select-none">
      {/* Ambient Radial Lights */}
      <div className="pointer-events-none absolute top-1/4 left-1/3 w-[520px] h-[520px] bg-[#F59E0B]/12 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/3 w-[460px] h-[460px] bg-[#D97706]/10 rounded-full blur-[130px]" />

      <div className="relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10 border border-[#F59E0B]/30 bg-[#0E1322]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        {/* Vibrant Gold Top Accent Line */}
        <div className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent shadow-[0_0_15px_#F59E0B]" />

        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#FCD34D] transition-colors mb-6 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Public Website
        </Link>

        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <LogoBadge variant="hero" linkTo="/" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#FCD34D] text-[11px] font-bold tracking-wider uppercase mb-2 font-mono">
            <BadgeCheck className="w-3.5 h-3.5 text-[#F59E0B]" /> STAFF &amp; ENGINEER PORTAL
          </div>

          <h1 className="text-2xl font-black text-white tracking-tight font-sans">
            Employee Workspace<span className="text-[#F59E0B]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Personal engineering dashboard, daily attendance, assigned sprint tasks &amp; internal letters.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1 font-sans">{error}</div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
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
                Security Password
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
                placeholder="Enter your confidential password"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[#F59E0B] focus:ring-1 focus:ring-[#F59E0B] transition-all"
                required
              />
              <Lock className="w-4 h-4 text-[#FCD34D] absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 px-4 rounded-xl font-extrabold uppercase tracking-wider text-xs text-black bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FCD34D] hover:brightness-110 shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Access Employee Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Previews */}
        <div className="mt-6 pt-5 border-t border-white/10">
          <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#F59E0B]" /> Instant Demo Employee Profiles:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickFill('WTE-EMP-0001', 'Admin@12345')}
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
              onClick={() => handleQuickFill('WTE-INT-0001', 'Admin@12345')}
              className="text-left p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#F59E0B]/50 hover:bg-[#F59E0B]/5 transition-all cursor-pointer group"
            >
              <div className="font-bold text-white text-[11px] group-hover:text-[#FCD34D] flex items-center justify-between">
                <span>Karthik S</span>
                <span className="font-mono text-[9px] text-[#F59E0B]">WTE-INT-0001</span>
              </div>
              <div className="text-[10px] text-slate-400 truncate">Software Engineering Intern</div>
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-slate-500">
            Need account access or forgot your Employee ID? Contact{' '}
            <Link to="/contact" className="text-[#FCD34D] hover:underline">
              Internal IT Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLoginPage;

