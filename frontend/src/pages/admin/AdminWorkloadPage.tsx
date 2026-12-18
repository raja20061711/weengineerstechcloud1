import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Link } from 'react-router-dom';
import {
  Users,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Percent,
  Layers,
  Sparkles,
} from 'lucide-react';

export const AdminWorkloadPage: React.FC = () => {
  const [workload, setWorkload] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');

  useEffect(() => {
    api
      .getWorkload()
      .then((res) => {
        if (res.success && res.workload) {
          setWorkload(res.workload);
        }
      })
      .catch((err) => console.error('Failed to load workload:', err))
      .finally(() => setLoading(false));
  }, []);

  const departments = Array.from(new Set(workload.map((w) => w.department))).filter(Boolean);

  const filtered = workload.filter((w) => {
    const matchesDept = deptFilter === 'all' || w.department === deptFilter;
    const matchesSearch =
      !search ||
      w.fullName.toLowerCase().includes(search.toLowerCase()) ||
      w.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      (w.skills || []).some((s: string) => s.toLowerCase().includes(search.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  const greenCount = workload.filter((w) => w.indicator === 'green').length;
  const yellowCount = workload.filter((w) => w.indicator === 'yellow').length;
  const redCount = workload.filter((w) => w.indicator === 'red').length;

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[50vh] text-slate-400">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mr-3" />
        <span>Loading workforce capacity & sprint workloads...</span>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Users className="w-6 h-6 text-cyan-400" />
            Employee Workload & Capacity Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry on active project allocations, pending tasks, and resource saturation.
          </p>
        </div>

        <Link
          to="/admin/team-allocation"
          className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" /> Rebalance Team Allocation
        </Link>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1">
            Total Engineering Roster
          </span>
          <div className="text-2xl font-black text-white">{workload.length}</div>
          <span className="text-[11px] text-slate-500 mt-1 block">Active across all departments</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-emerald-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 block mb-1">
            Available (&lt; 60% Capacity)
          </span>
          <div className="text-2xl font-black text-emerald-300">{greenCount}</div>
          <span className="text-[11px] text-emerald-400/80 mt-1 block font-semibold">
            Ready for project allocation
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-amber-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-amber-400 block mb-1">
            Moderately Occupied (60-85%)
          </span>
          <div className="text-2xl font-black text-amber-300">{yellowCount}</div>
          <span className="text-[11px] text-amber-400/80 mt-1 block font-semibold">
            Balanced sprint load
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-rose-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-rose-400 block mb-1">
            Overloaded (&gt; 85% Saturation)
          </span>
          <div className="text-2xl font-black text-rose-400">{redCount}</div>
          <span className="text-[11px] text-rose-400/80 mt-1 block font-semibold">
            Avoid assigning new tasks
          </span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-gradient-to-br from-[#121626] to-[#0A0D15] p-4 rounded-2xl border border-white/[0.08]">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, ID or skill..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#121626] border border-white/10 text-xs font-semibold text-slate-300 outline-none focus:border-cyan-400 cursor-pointer"
          >
            <option value="all">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Workload Data Table */}
      <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
              <tr>
                <th className="py-3 px-4">Engineer</th>
                <th className="py-3 px-4">Department & Level</th>
                <th className="py-3 px-4 text-center">Active Projects</th>
                <th className="py-3 px-4 text-center">Active Tasks</th>
                <th className="py-3 px-4 text-center">Completed</th>
                <th className="py-3 px-4 min-w-[170px]">Workload Saturation</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.map((item) => (
                <tr key={item._id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-white text-xs">{item.fullName}</div>
                    <div className="font-mono text-[10px] text-slate-400">{item.employeeId}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-200">{item.department}</div>
                    <div className="text-[10px] text-slate-400">{item.designation} &bull; {item.experienceLevel}</div>
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-white">
                    {item.activeProjectsCount}
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-amber-300">
                    {item.activeTasksCount}
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-400">
                    {item.completedTasksCount}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                      <span className="font-bold text-white">{item.workloadPercentage}%</span>
                      <span
                        className={
                          item.indicator === 'green'
                            ? 'text-emerald-400'
                            : item.indicator === 'yellow'
                            ? 'text-amber-400'
                            : 'text-rose-400'
                        }
                      >
                        {item.workloadPercentage < 60 ? 'Optimal' : item.workloadPercentage <= 85 ? 'Moderate' : 'Heavy'}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden border border-white/[0.08]">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          item.indicator === 'green'
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                            : item.indicator === 'yellow'
                            ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                            : 'bg-gradient-to-r from-rose-500 to-red-500'
                        }`}
                        style={{ width: `${item.workloadPercentage}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        item.indicator === 'green'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                          : item.indicator === 'yellow'
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.indicator === 'green'
                            ? 'bg-emerald-400'
                            : item.indicator === 'yellow'
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                        }`}
                      />
                      {item.availability}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      to="/admin/team-allocation"
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 text-xs font-semibold inline-flex items-center gap-1 transition-all"
                    >
                      Allocate <ArrowRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

