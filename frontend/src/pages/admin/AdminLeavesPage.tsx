import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { LeaveRequestItem } from '../../types';
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Building,
  Filter,
} from 'lucide-react';

export const AdminLeavesPage: React.FC = () => {
  const [leaves, setLeaves] = useState<LeaveRequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const res = await api.getAllLeavesAdmin();
      if (res.success) setLeaves(res.leaves);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleReview = async (id: string, status: 'Approved' | 'Rejected') => {
    const comment = window.prompt(`Please enter any operational notes for this ${status.toLowerCase()} decision:`) || '';
    try {
      const res = await api.reviewLeaveRequest(id, status, comment);
      if (res.success) {
        fetchLeaves();
      }
    } catch (err: any) {
      alert(err.message || 'Error updating leave request');
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <Calendar className="w-6 h-6 text-[#E6C875]" />
          Attendance & Leave Management
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Review employee leave applications, monitor operational coverage, and approve time-off requests.
        </p>
      </div>

      {/* Table */}
      <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl backdrop-blur-xl overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-slate-400 text-xs">Loading leave requests...</div>
        ) : leaves.length === 0 ? (
          <div className="p-16 text-center text-slate-400 text-xs">No pending leave requests.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[11px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3 px-4">Leave ID</th>
                  <th className="py-3 px-4">Employee</th>
                  <th className="py-3 px-4">Leave Type</th>
                  <th className="py-3 px-4">Duration & Days</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {leaves.map((leave) => (
                  <tr key={leave._id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#E6C875]">{leave.leaveId}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{leave.employeeName}</div>
                      <div className="text-[11px] text-slate-400">{leave.department} &bull; {leave.employeeId}</div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-200">{leave.leaveType}</td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-white">
                        {new Date(leave.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} -{' '}
                        {new Date(leave.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </div>
                      <div className="text-[11px] text-slate-400">{leave.totalDays} day(s)</div>
                    </td>
                    <td className="py-3 px-4 max-w-xs truncate text-slate-300">{leave.reason}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          leave.status === 'Approved'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                            : leave.status === 'Rejected'
                            ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                            : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {leave.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {leave.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleReview(leave._id, 'Approved')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold text-xs hover:bg-emerald-500/30 transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReview(leave._id, 'Rejected')}
                            className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 font-semibold text-xs hover:bg-rose-500/30 transition-colors cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-500 text-[11px] font-medium">Reviewed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

