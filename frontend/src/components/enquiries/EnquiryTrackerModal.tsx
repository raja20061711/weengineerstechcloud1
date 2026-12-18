import React, { useState } from 'react';
import { api } from '../../services/api';
import { Search, X, AlertCircle } from 'lucide-react';

interface EnquiryData {
  referenceCode: string;
  clientName: string;
  service: string;
  status: string;
  submittedAt: string;
  timeline: { status: string; date: string }[];
}

export const EnquiryTrackerModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [referenceCode, setReferenceCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EnquiryData | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!referenceCode.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await api.trackEnquiry(referenceCode.trim());
      if (res.success && res.enquiry) {
        setResult(res.enquiry);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'No enquiry found with that reference number.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-[#0E1017] rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-white/10 relative animate-in zoom-in-95 duration-150 text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-white/[0.04] text-[#E5A93C] flex items-center justify-center border border-[#E5A93C]/40 shadow-sm">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-white text-lg">Track Project Enquiry</h3>
            <p className="text-xs text-gray-400">Check current review stage and timeline status</p>
          </div>
        </div>

        <form onSubmit={handleTrack} className="mb-5">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. WTE-ENQ-2026-0001"
              value={referenceCode}
              onChange={(e) => setReferenceCode(e.target.value.toUpperCase())}
              className="input-dark font-mono uppercase tracking-wider text-sm flex-1"
            />
            <button
              type="submit"
              disabled={loading || !referenceCode.trim()}
              className="btn-gold-solid py-2.5 px-5 text-xs font-bold whitespace-nowrap disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Track'}
            </button>
          </div>
        </form>

        {error && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-400" />
            <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="bg-[#070709] border border-white/10 rounded-2xl p-4.5 space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Service Tracked</span>
                <p className="font-bold text-sm text-white">{result.service}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E5A93C] text-black shadow-sm">
                {result.status || 'Received'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-gray-500 block text-[11px]">Logged On:</span>
                <span className="font-medium text-gray-300">
                  {new Date(result.submittedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div>
                <span className="text-gray-500 block text-[11px]">Contact Person:</span>
                <span className="font-medium text-gray-300">{result.clientName}</span>
              </div>
            </div>

            {result.timeline && result.timeline.length > 0 && (
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs space-y-1.5">
                <span className="text-[10px] font-bold text-[#E5A93C] uppercase tracking-wider block mb-1">
                  Progress Milestones
                </span>
                {result.timeline.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-gray-400 text-[11px]">
                    <span className="text-gray-200">{item.status}</span>
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
