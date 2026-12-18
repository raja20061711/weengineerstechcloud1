import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { SupportTicketItem } from '../../types';
import {
  HelpCircle,
  MessageSquare,
  Clock,
  AlertCircle,
  CheckCircle2,
  X,
  Send,
  User,
} from 'lucide-react';

export const AdminSupportTicketsPage: React.FC = () => {
  const [tickets, setTickets] = useState<SupportTicketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  // Selected Ticket Drawer Modal
  const [selectedTicket, setSelectedTicket] = useState<SupportTicketItem | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [submittingReply, setSubmittingReply] = useState(false);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const res = await api.getSupportTickets({ status: statusFilter });
      if (res.success) setTickets(res.tickets);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [statusFilter]);

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !replyMessage.trim()) return;
    setSubmittingReply(true);
    try {
      const res = await api.replySupportTicket(selectedTicket._id, replyMessage.trim());
      if (res.success) {
        setSelectedTicket(res.ticket);
        setReplyMessage('');
        fetchTickets();
      }
    } catch (err: any) {
      alert(err.message || 'Error sending reply');
    } finally {
      setSubmittingReply(false);
    }
  };

  const handleResolve = async (ticketId: string) => {
    const notes = window.prompt('Resolution notes:') || 'Resolved by engineering support.';
    try {
      const res = await api.updateSupportTicketStatus(ticketId, 'Resolved', notes);
      if (res.success) {
        setSelectedTicket(res.ticket);
        fetchTickets();
      }
    } catch (err: any) {
      alert(err.message || 'Error updating status');
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-[#E6C875]" />
          Support Ticket Management
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Respond to client inquiries, technical support tickets, and project deliverable queries.
        </p>
      </div>

      {/* Table */}
      <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl backdrop-blur-xl overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-slate-400 text-xs">Loading support tickets...</div>
        ) : tickets.length === 0 ? (
          <div className="p-16 text-center text-slate-400 text-xs">No active support tickets.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[11px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3 px-4">Ticket ID</th>
                  <th className="py-3 px-4">Subject & Category</th>
                  <th className="py-3 px-4">Requester</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {tickets.map((t) => (
                  <tr key={t._id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#E6C875]">{t.ticketId}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{t.subject}</div>
                      <div className="text-[11px] text-slate-400">{t.category}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-200">{t.requesterName}</div>
                      <div className="text-[11px] text-slate-400">{t.requesterEmail}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-300">{t.priority}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          t.status === 'Resolved'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                            : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedTicket(t)}
                        className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold cursor-pointer transition-all"
                      >
                        View Thread ({t.messages?.length || 0})
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Ticket Conversation Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95 my-8">
            <button
              onClick={() => setSelectedTicket(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 pb-4 border-b border-white/[0.08]">
              <span className="font-mono text-xs font-bold text-[#E6C875]">{selectedTicket.ticketId}</span>
              <h2 className="text-xl font-bold text-white mt-0.5">{selectedTicket.subject}</h2>
              <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                <span>From: <strong className="text-slate-200">{selectedTicket.requesterName}</strong></span>
                <span>&bull;</span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/30">{selectedTicket.category}</span>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="space-y-3 max-h-64 overflow-y-auto mb-4 p-3 bg-white/[0.02] rounded-2xl border border-white/[0.08]">
              {selectedTicket.messages.map((m, i) => (
                <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/[0.06] space-y-1 text-xs">
                  <div className="flex justify-between font-bold text-slate-200">
                    <span className="text-[#E6C875]">{m.senderName} ({m.senderRole})</span>
                    <span className="text-[10px] text-slate-500 font-normal">
                      {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{m.message}</p>
                </div>
              ))}
            </div>

            {/* Reply Form */}
            {selectedTicket.status !== 'Resolved' && selectedTicket.status !== 'Closed' && (
              <form onSubmit={handleSendReply} className="space-y-3">
                <textarea
                  rows={3}
                  required
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="Type an official response..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-[#D4972C]"
                />
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleResolve(selectedTicket._id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 cursor-pointer"
                  >
                    Mark as Resolved
                  </button>
                  <button
                    type="submit"
                    disabled={submittingReply}
                    className="btn-primary py-2 px-5 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Reply
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

