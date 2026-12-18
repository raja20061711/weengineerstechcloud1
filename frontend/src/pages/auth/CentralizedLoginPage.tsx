import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../../components/ui/LogoBadge';
import {
  Shield,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  ArrowLeft,
  Sparkles,
  KeyRound,
  UserCheck,
  Briefcase,
  Users,
  Compass,
} from 'lucide-react';

export const CentralizedLoginPage: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Please provide your Employee ID or Email and password.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await login({ email: identifier.trim(), password });
      if (res.success && res.user) {
        const role = res.user.role;
        // Role-based automatic redirection
        if (role === 'founder') {
          navigate('/founder/dashboard');
        } else if (role === 'project_manager') {
          navigate('/manager/dashboard');
        } else if (role === 'employee' || role === 'intern') {
          navigate('/employee/dashboard');
        } else {
          // super_admin, admin, hr_admin, finance_admin, content_manager
          navigate('/admin/dashboard');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Invalid credentials or unauthorized account access.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (id: string, pwd: string) => {
    setIdentifier(id);
    setPassword(pwd);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-cyan-600/10 rounded-full blur-[150px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-[#D4972C]/10 rounded-full blur-[140px]" />

      <div className="relative z-10 w-full max-w-lg rounded-3xl p-8 sm:p-10 border border-white/10 bg-[#0E1322]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
        {/* Top Gradient Accent Line */}
        <div className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00F2FE]" />

        {/* Back Link */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
          </Link>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
            Unified Single Sign-On
          </span>
        </div>

        {/* Logo and Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <LogoBadge variant="hero" linkTo="/" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center justify-center gap-2">
            Company Portal Access
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
            Log in with your official corporate email or Employee ID. The system will automatically route you to your authorized dashboard.
          </p>
        </div>

        {/* Role Badges Supported */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6 text-[10.5px]">
          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
            Super Admin
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
            Admin
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
            Project Manager
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
            Employee
          </span>
          <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300 font-medium">
            Intern
          </span>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-5 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-300 text-xs animate-in fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
            <div className="flex-1 font-medium">{error}</div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Work Email or Employee ID
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. admin@weengineers.tech or WTE-EMP-0001"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-mono"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">Password / Security Key</label>
              <Link
                to="/forgot-password"
                className="text-xs text-cyan-400/80 hover:text-cyan-300 transition-colors font-medium"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-12 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/30 transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-white px-1.5 py-0.5 rounded cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 rounded-xl font-bold text-xs tracking-wide uppercase bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                Authenticating...
              </span>
            ) : (
              <>
                <span>Sign In to Workstation</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo Fast-Switch Pills for Easy Verification */}
        <div className="mt-8 pt-5 border-t border-white/[0.08]">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2 text-center">
            Quick Fill Demo Roles (Default Pass: <span className="text-amber-400">Admin@12345</span>)
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickFill('admin@weengineers.tech', 'Admin@12345')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all cursor-pointer group"
            >
              <div className="font-bold text-cyan-300 flex items-center justify-between">
                <span>Super Admin</span>
                <Shield className="w-3 h-3 text-cyan-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-[10px] text-slate-400 truncate">admin@weengineers.tech</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('pm@weengineers.tech', 'Admin@12345')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all cursor-pointer group"
            >
              <div className="font-bold text-[#E6C875] flex items-center justify-between">
                <span>Project Mgr</span>
                <Briefcase className="w-3 h-3 text-[#E6C875] group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-[10px] text-slate-400 truncate">pm@weengineers.tech</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('suresh@weengineers.tech', 'Admin@12345')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all cursor-pointer group"
            >
              <div className="font-bold text-emerald-300 flex items-center justify-between">
                <span>Employee</span>
                <UserCheck className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-[10px] text-slate-400 truncate">suresh@weengineers.tech</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('intern@weengineers.tech', 'Admin@12345')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all cursor-pointer group"
            >
              <div className="font-bold text-teal-300 flex items-center justify-between">
                <span>Intern</span>
                <Users className="w-3 h-3 text-teal-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-[10px] text-slate-400 truncate">intern@weengineers.tech</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickFill('founder@weengineers.tech', 'Admin@12345')}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all cursor-pointer group sm:col-span-2"
            >
              <div className="font-bold text-purple-300 flex items-center justify-between">
                <span>Executive Founder</span>
                <Sparkles className="w-3 h-3 text-purple-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-[10px] text-slate-400 truncate">founder@weengineers.tech</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

