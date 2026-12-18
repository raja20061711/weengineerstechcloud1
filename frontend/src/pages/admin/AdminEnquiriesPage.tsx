import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { EnquiryItem } from '../../types';
import {
  Inbox,
  Search,
  FileSpreadsheet,
  Calendar,
  DollarSign,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  X,
  ExternalLink,
  Briefcase,
  User,
  Building,
  Mail,
  Phone,
} from 'lucide-react';

export const AdminEnquiriesPage: React.FC = () => {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(null);
  const [newNote, setNewNote] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminEnquiries({
        search,
        status: statusFilter === 'all' ? undefined : statusFilter,
      });
      if (res.success) {
        setEnquiries(res.enquiries);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingStatus(true);
    try {
      await api.updateEnquiryStatus(id, newStatus);
      fetchEnquiries();
      if (selectedEnquiry && selectedEnquiry._id === id) {
        setSelectedEnquiry({ ...selectedEnquiry, status: newStatus as any });
      }
    } catch (err: any) {
      alert(err.message || 'Error updating status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnquiry || !newNote.trim()) return;
    setSavingNote(true);
    try {
      const res = await api.addEnquiryNote(selectedEnquiry._id, newNote);
      if (res.success) {
        setSelectedEnquiry(res.enquiry);
        setNewNote('');
        fetchEnquiries();
      }
    } catch (err: any) {
      alert(err.message || 'Error adding note');
    } finally {
      setSavingNote(false);
    }
  };

  const statuses = [
    'Submitted',
    'Contacted',
    'Requirement Gathering',
    'Proposal Sent',
    'Negotiation',
    'Won / Converted',
    'Lost',
  ];

  return (
    <div className="space-y-6 text-slate-100 max-w-7xl mx-auto select-none">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold mb-1.5">
            <Inbox className="w-3.5 h-3.5 text-cyan-400" /> CLIENT PIPELINE
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 font-sans">
            Client Enquiries &amp; Pipeline<span className="text-[#D4972C]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Track client inbound leads, manage status milestones, and record team notes.
          </p>
        </div>

        <a
          href="/api/v1/admin/enquiries/export"
          download
          className="px-4 py-2 rounded-xl text-xs font-bold text-slate-200 bg-white/5 border border-white/10 hover:border-emerald-500/40 hover:text-emerald-300 flex items-center gap-2 transition-all cursor-pointer self-start sm:self-auto"
        >
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Export CSV
        </a>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-3.5 rounded-2xl bg-gradient-to-br from-[#121626]/80 to-[#0A0D16] border border-white/[0.08]">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by name, ref code, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'bg-black/40 text-slate-400 border border-white/5 hover:text-white'
            }`}
          >
            All
          </button>
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-black/40 text-slate-400 border border-white/5 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="rounded-3xl border border-white/10 bg-[#0E1322] shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.03] border-b border-white/10 text-slate-300 font-mono font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Client</th>
                <th className="p-4">Service</th>
                <th className="p-4">Budget / Timeline</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans text-xs">
              {enquiries.map((enq) => (
                <tr key={enq._id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 font-mono font-bold text-cyan-400">{enq.referenceCode}</td>
                  <td className="p-4">
                    <span className="font-bold text-white block">{enq.fullName}</span>
                    <span className="text-[11px] text-slate-400 block font-mono">{enq.email}</span>
                    {enq.companyName && (
                      <span className="text-[10px] text-[#E6C875] font-medium">{enq.companyName}</span>
                    )}
                  </td>
                  <td className="p-4 text-slate-300 font-medium">{enq.service}</td>
                  <td className="p-4 text-slate-400 font-mono text-[11px]">
                    <span className="block text-white font-semibold">{enq.budget || 'Unspecified'}</span>
                    <span className="text-[10px] text-slate-500">{enq.timeline || 'Flexible'}</span>
                  </td>
                  <td className="p-4">
                    <select
                      value={enq.status}
                      disabled={updatingStatus}
                      onChange={(e) => handleStatusChange(enq._id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-xl border border-white/15 bg-[#090C15] text-xs font-semibold text-slate-200 cursor-pointer focus:outline-none focus:border-cyan-400"
                    >
                      {statuses.map((s) => (
                        <option className="bg-[#0E1322] text-white" key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4 text-slate-400 font-mono text-[11px]">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedEnquiry(enq)}
                      className="px-3 py-1.5 rounded-xl text-[11px] font-bold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all cursor-pointer"
                    >
                      Inspect Dossier
                    </button>
                  </td>
                </tr>
              ))}
              {enquiries.length === 0 && !loading && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400 font-mono text-xs">
                    No client inquiries matching current filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dossier & Internal Notes Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-[#0E1322] rounded-3xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl border border-cyan-500/40 text-slate-100">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 mb-1 inline-block">
                  Enquiry Dossier &bull; {selectedEnquiry.referenceCode}
                </span>
                <h3 className="font-sans font-bold text-white text-lg">
                  {selectedEnquiry.fullName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 text-xs">
              {/* Meta Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-black/40 border border-white/5">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Official Email</span>
                  <span className="font-semibold text-white font-mono break-all">{selectedEnquiry.email}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Phone Number</span>
                  <span className="font-semibold text-white font-mono">{selectedEnquiry.phone || '—'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Company / Entity</span>
                  <span className="font-semibold text-white">{selectedEnquiry.companyName || '—'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Target Service</span>
                  <span className="font-semibold text-cyan-300">{selectedEnquiry.service}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Budget Range</span>
                  <span className="font-semibold text-emerald-400 font-mono">{selectedEnquiry.budget || 'Flexible'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Timeline</span>
                  <span className="font-semibold text-white">{selectedEnquiry.timeline || 'Standard'}</span>
                </div>
              </div>

              {/* Message Payload */}
              <div>
                <span className="font-bold text-[#E6C875] uppercase tracking-wider block mb-1 font-mono text-[10px]">
                  Client Requirement Brief
                </span>
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 text-slate-200 leading-relaxed font-sans">
                  {selectedEnquiry.description}
                </div>
              </div>

              {/* Internal Work Notes */}
              <div>
                <span className="font-bold text-[#E6C875] uppercase tracking-wider block mb-2 font-mono text-[10px]">
                  Internal Team Notes &amp; Follow-Ups
                </span>
                <div className="space-y-2 mb-4">
                  {(selectedEnquiry.internalNotes || []).map((note, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs text-slate-300"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 font-mono">
                        <span className="text-cyan-300 font-bold">{note.authorName}</span>
                        <span>{new Date(note.createdAt).toLocaleString()}</span>
                      </div>
                      <p>{note.note}</p>
                    </div>
                  ))}
                  {(!selectedEnquiry.internalNotes || selectedEnquiry.internalNotes.length === 0) && (
                    <p className="text-slate-500 italic text-[11px]">No internal team notes recorded yet.</p>
                  )}
                </div>

                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add confidential sprint/sales note..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="submit"
                    disabled={savingNote || !newNote.trim()}
                    className="px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-teal-300 hover:brightness-110 disabled:opacity-50 cursor-pointer"
                  >
                    Post Note
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiriesPage;
