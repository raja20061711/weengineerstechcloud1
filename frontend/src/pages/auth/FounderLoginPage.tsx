import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../../components/ui/LogoBadge';
import { Crown, Lock, Mail, ArrowRight, AlertCircle, ArrowLeft, KeyRound } from 'lucide-react';

export const FounderLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide executive identity email and passphrase.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await login({ email, password });
      if (res.success) {
        navigate('/founder/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Founder authentication failed. Access strictly restricted.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden select-none">
      {/* Soft Ambient Radial Lights */}
      <div className="pointer-events-none absolute top-1/4 left-1/3 w-[520px] h-[520px] bg-indigo-600/15 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/3 w-[480px] h-[480px] bg-cyan-500/12 rounded-full blur-[130px]" />

      <div className="relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10 border border-white/10 bg-[#0E1322]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        <div className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-[3px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#00F2FE]" />

        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors mb-6 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Public Showcase
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <LogoBadge variant="hero" linkTo="/" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold tracking-wider uppercase mb-2 font-mono shadow-xs">
            <Crown className="w-3.5 h-3.5 text-cyan-400" /> FOUNDER EXECUTIVE ACCESS
          </div>

          <h1 className="text-2xl font-black text-white uppercase tracking-tight font-sans">
            Founder Identity Vault<span className="text-cyan-400">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Board governance, financial auditing, and corporate trajectory
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2 mb-6">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Founder Identity Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="email"
                placeholder="founder@weengineers.tech"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-slate-500 bg-[#080B14] border border-white/10 hover:border-white/20 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                Master Security Passphrase
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] font-bold text-cyan-400 hover:underline"
              >
                Reset Access?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-slate-500 bg-[#080B14] border border-white/10 hover:border-white/20 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 transition-all outline-none"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-indigo-500 via-blue-600 to-cyan-400 hover:from-indigo-400 hover:via-blue-500 hover:to-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-3"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Verifying Founder Credentials...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Crown className="w-4 h-4" />
                Authenticate Executive Session
              </span>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              setEmail('founder@weengineers.tech');
              setPassword('Admin@12345');
              setError(null);
            }}
            className="w-full text-left p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-400/50 hover:bg-purple-500/5 transition-all cursor-pointer group"
          >
            <div className="font-bold text-white text-[11px] group-hover:text-purple-300 flex items-center justify-between">
              <span>Quick Demo: Founder</span>
              <span className="font-mono text-[9px] text-purple-400">Admin@12345</span>
            </div>
            <div className="text-[10px] text-slate-400">founder@weengineers.tech</div>
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-[11px] text-slate-400 font-mono">
            Zero-Trust Vault &bull; High-Privilege Telemetry Enabled
          </p>
        </div>
      </div>
    </div>
  );
};
export default FounderLoginPage;
