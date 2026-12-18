import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { CertificateVerificationResult } from '../types';
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Download,
  Calendar,
  Building,
  UserCheck,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

export const CertificateVerificationPage: React.FC = () => {
  const { certificateId } = useParams<{ certificateId?: string }>();
  const navigate = useNavigate();

  const [inputCode, setInputCode] = useState(certificateId || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertificateVerificationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchVerification = async (code: string) => {
    if (!code.trim()) return;
    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const res = await api.verifyCertificate(code.trim().toUpperCase());
      setResult(res);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No official certificate was found matching this identification number. Please verify the code.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (certificateId) {
      setInputCode(certificateId);
      fetchVerification(certificateId);
    }
  }, [certificateId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    navigate(`/verify/${inputCode.trim().toUpperCase()}`);
    fetchVerification(inputCode.trim().toUpperCase());
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#E5A93C]/10 blur-[140px]" />

      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#E5A93C]/30 text-xs font-semibold text-[#E5A93C] mb-4 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            Official Credential Verification Service
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            Certificate &amp; Credential Verification
          </h1>
          <p className="mt-3 text-sm text-gray-400 max-w-xl mx-auto">
            Validate the authenticity of official completion certificates, internships, and credentials issued by{' '}
            <strong className="text-white">WeEngineersTech</strong>.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-[#0E1017] rounded-2xl border border-white/10 p-5 shadow-2xl mb-8">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Enter Certificate ID (e.g. WTE-CERT-2026-0001)"
                className="input-dark pl-11 text-sm uppercase font-mono tracking-wider"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !inputCode.trim()}
              className="btn-gold-solid py-3 px-6 text-xs font-bold tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'VERIFYING...' : 'VERIFY NOW'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-[#0E1017] rounded-2xl border border-white/10 p-12 text-center">
            <div className="w-10 h-10 border-2 border-[#E5A93C] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-semibold text-white">Validating cryptographic record with registry...</p>
            <p className="text-xs text-gray-400 mt-1">Checking official certificate ledger for WeEngineersTech</p>
          </div>
        )}

        {/* Error State */}
        {errorMsg && !loading && (
          <div className="bg-red-500/10 rounded-2xl border border-red-500/30 p-8 text-center animate-in fade-in duration-300">
            <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-red-300 font-heading">Verification Unsuccessful</h3>
            <p className="text-xs text-red-400 max-w-md mx-auto mt-2 leading-relaxed">{errorMsg}</p>
            <p className="text-[11px] text-gray-500 mt-4">
              If you believe this record is legitimate, please contact{' '}
              <a href="mailto:contact@weengineers.tech" className="text-[#E5A93C] font-semibold underline">
                contact@weengineers.tech
              </a>{' '}
              with a scanned copy of your document.
            </p>
          </div>
        )}

        {/* Verified Result Card */}
        {result?.certificate && !loading && (
          <div className="bg-[#0E1017] rounded-2xl border border-[#E5A93C]/40 overflow-hidden shadow-2xl animate-in fade-in duration-300">
            {/* Verification Status Header */}
            <div
              className={`px-6 py-4 flex items-center justify-between border-b ${
                result.valid
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              <div className="flex items-center gap-2.5 font-bold text-xs tracking-wide">
                {result.valid ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <ShieldAlert className="w-5 h-5 text-red-400" />}
                {result.valid ? 'OFFICIALLY VERIFIED CREDENTIAL' : 'REVOKED OR INVALID CREDENTIAL'}
              </div>
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-black/60 border border-white/10 text-white font-bold">
                {result.certificate.certificateId}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Recipient & Title */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5A93C]">
                  Recipient Name
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5 font-heading">
                  {result.certificate.recipientName}
                </h2>
              </div>

              {/* Certificate Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Credential Type
                  </span>
                  <p className="text-sm font-semibold text-white mt-1">{result.certificate.type}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Designation / Role
                  </span>
                  <p className="text-sm font-semibold text-white mt-1">{result.certificate.role}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Engagement / Project Title
                  </span>
                  <p className="text-sm font-semibold text-white mt-1">
                    {result.certificate.internshipOrProjectTitle}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E5A93C]" /> Issue Date
                  </span>
                  <p className="text-sm font-medium text-white mt-1">
                    {new Date(result.certificate.issueDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-[#E5A93C]" /> Issuing Organization
                  </span>
                  <p className="text-sm font-bold text-white mt-1">
                    {result.certificate.issuingOrganization || 'WEENGINEERSTECH'}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-[#E5A93C]" /> Authorized Signatory
                  </span>
                  <p className="text-sm font-medium text-white mt-1">
                    {result.certificate.authorizedSignatory} •{' '}
                    <span className="text-gray-400">{result.certificate.authorizedDesignation}</span>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={api.getCertificatePdfDownloadUrl(result.certificate.certificateId)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold-solid py-2.5 px-5 text-xs font-bold tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD OFFICIAL PDF
                </a>
                <Link
                  to="/"
                  className="text-xs font-semibold text-gray-400 hover:text-[#E5A93C] inline-flex items-center gap-1 transition-colors"
                >
                  Return to Homepage
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificateVerificationPage;
