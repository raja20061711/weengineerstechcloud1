import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ReviewItem } from '../../types';
import {
  Star,
  CheckCircle,
  XCircle,
  Flag,
  Trash2,
  Building,
  User,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const AdminReviewsPage: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await api.getReviews();
      if (res.success) {
        setReviews(res.reviews);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleModerate = async (id: string, status: 'approved' | 'rejected') => {
    try {
      const res = await api.moderateReview(id, status);
      if (res.success) {
        setReviews((prev) => prev.map((r) => (r._id === id ? res.review : r)));
      }
    } catch (err: any) {
      alert(err.message || 'Error updating review');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      const res = await api.deleteReview(id);
      if (res.success) {
        setReviews((prev) => prev.filter((r) => r._id !== id));
      }
    } catch (err: any) {
      alert(err.message || 'Error deleting review');
    }
  };

  const filtered = reviews.filter((r) =>
    statusFilter === 'all'
      ? true
      : statusFilter === 'flagged'
      ? r.isFlagged
      : r.status === statusFilter
  );

  return (
    <div className="space-y-6 text-slate-100 max-w-7xl mx-auto select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/30 text-[#E6C875] text-[10px] font-mono font-bold mb-1.5">
            <Star className="w-3.5 h-3.5 text-[#D4972C]" /> SOCIAL PROOF &bull; TESTIMONIALS
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 font-sans">
            Review Moderation Center<span className="text-[#D4972C]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Audit client testimonials, verify project associations, and approve public display.
          </p>
        </div>

        <div className="flex gap-1.5 self-start sm:self-auto p-1 rounded-xl bg-black/40 border border-white/10">
          {['all', 'pending', 'approved', 'rejected', 'flagged'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold capitalize transition-all cursor-pointer ${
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((rev) => (
          <div
            key={rev._id}
            className={`rounded-3xl p-6 bg-gradient-to-br from-[#121626] via-[#0E1322] to-[#0A0D15] border border-white/10 shadow-2xl flex flex-col justify-between ${
              rev.isFlagged ? 'border-rose-500/50 bg-rose-950/20' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-[#E6C875]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E6C875]" />
                  ))}
                  <span className="text-xs font-bold font-mono text-slate-300 ml-1">({rev.rating}/5)</span>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                    rev.status === 'approved'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : rev.status === 'pending'
                      ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {rev.status}
                </span>
              </div>

              {rev.isFlagged && (
                <div className="mb-3 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-[11px] flex items-center gap-2">
                  <Flag className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                  <span>Flagged: {rev.flagReason || 'Requires editorial scrutiny'}</span>
                </div>
              )}

              <p className="text-xs text-slate-300 italic leading-relaxed mb-4 font-sans">
                "{rev.reviewText}"
              </p>

              <div className="mb-4">
                <span className="font-bold text-white text-xs block font-sans">{rev.clientName}</span>
                <span className="text-[11px] text-slate-400">
                  {rev.clientRole ? `${rev.clientRole}, ` : ''}
                  {rev.clientCompany || 'Corporate Client'}
                </span>
                {rev.projectId && (
                  <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-mono mt-1 block max-w-fit">
                    Project: {rev.projectId.title}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] text-slate-500 font-mono">
                {new Date(rev.createdAt).toLocaleDateString()}
              </span>

              <div className="flex items-center gap-2">
                {rev.status !== 'approved' && (
                  <button
                    onClick={() => handleModerate(rev._id, 'approved')}
                    className="p-1.5 px-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all"
                    title="Approve Review"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Approve
                  </button>
                )}

                {rev.status !== 'rejected' && (
                  <button
                    onClick={() => handleModerate(rev._id, 'rejected')}
                    className="p-1.5 px-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all"
                    title="Reject Review"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Reject
                  </button>
                )}

                <button
                  onClick={() => handleDelete(rev._id)}
                  className="p-1.5 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer transition-colors"
                  title="Delete Review"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && !loading && (
          <div className="col-span-full p-12 text-center text-slate-400 font-mono text-xs rounded-3xl bg-[#0E1322] border border-white/10">
            No testimonials matching criteria
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReviewsPage;
