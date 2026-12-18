import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import { LogoBadge } from '../../components/ui/LogoBadge';
import { Lock, CheckCircle2, ArrowRight, AlertCircle, KeyRound, ArrowLeft } from 'lucide-react';

export const ResetPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token') || '';

  const [token, setToken] = useState(tokenFromUrl);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError('Please provide a valid cryptographic reset token.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must contain at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.resetPassword({ token, newPassword });
      if (res.success) {
        setSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || 'Password reset token expired or invalid.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden select-none">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#E5A93C]/10 rounded-full blur-[140px]" />

      <div className="relative z-10 w-full max-w-md rounded-3xl p-8 sm:p-10 border-2 border-[#E5A93C]/35 bg-gradient-to-b from-[#101422]/95 via-[#0A0D15]/95 to-[#06080D]/98 shadow-[0_25px_70px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute -top-px left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#FFD680] to-transparent shadow-[0_0_15px_#FFD680]" />

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <LogoBadge variant="hero" linkTo="/" />
          </div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight font-sans">
            Set New Password<span className="text-[#E5A93C]">.</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Securely configure your updated authentication credentials.
          </p>
        </div>

        {success ? (
          <div className="text-center space-y-4">
            <div className="w-14 h-14 bg-[#E5A93C]/10 text-[#F7C66B] rounded-2xl flex items-center justify-center mx-auto border border-[#E5A93C]/30 shadow-[0_0_20px_rgba(229,169,60,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-white">Password Updated Successfully</h3>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              Your security password has been changed. You can now authenticate with your new credentials.
            </p>
            <div className="pt-4">
              <Link to="/command-center" className="btn-gold-solid text-xs py-3.5 px-6 w-full text-center">
                Proceed to Command Center Sign In
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Reset Token
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#F7C66B] absolute left-3.5 top-3.5 opacity-75" />
                <input
                  type="text"
                  placeholder="Paste token or load from recovery link"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm font-mono text-white placeholder-gray-500 bg-[#07090F]/90 border border-white/10 hover:border-[#E5A93C]/40 focus:border-[#E5A93C] focus:ring-2 focus:ring-[#E5A93C]/25 transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                New Security Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#F7C66B] absolute left-3.5 top-3.5 opacity-75" />
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-gray-500 bg-[#07090F]/90 border border-white/10 hover:border-[#E5A93C]/40 focus:border-[#E5A93C] focus:ring-2 focus:ring-[#E5A93C]/25 transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#F7C66B] absolute left-3.5 top-3.5 opacity-75" />
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-gray-500 bg-[#07090F]/90 border border-white/10 hover:border-[#E5A93C]/40 focus:border-[#E5A93C] focus:ring-2 focus:ring-[#E5A93C]/25 transition-all outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold-solid w-full py-3.5 text-xs font-black tracking-wider uppercase mt-4 disabled:opacity-50 cursor-pointer shadow-[0_0_25px_rgba(229,169,60,0.4)]"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                  Updating Password...
                </span>
              ) : (
                <span>Update Password &amp; Finalize</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
export default ResetPasswordPage;
