import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ProjectItem, EmployeeItem } from '../../types';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  Filter,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Users,
  Briefcase,
  Sparkles,
} from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const [reportData, setReportData] = useState<{
    summary?: any;
    delayedProjects?: ProjectItem[];
    projects?: ProjectItem[];
    employees?: EmployeeItem[];
  }>({});
  const [loading, setLoading] = useState(true);
  const [activeReport, setActiveReport] = useState<'projects' | 'employees' | 'delayed' | 'workload'>('projects');
  const [projectFilter, setProjectFilter] = useState('all');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    api
      .getCompanyReports()
      .then((res) => {
        if (res.success) {
          setReportData(res);
        }
      })
      .catch((err) => console.error('Failed to load reports:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleExportCSV = () => {
    setExporting(true);
    try {
      let csvContent = 'data:text/csv;charset=utf-8,';
      if (activeReport === 'projects' || activeReport === 'delayed') {
        csvContent += 'Project ID,Title,Category,Status,Health,Progress,Target Date,Budget\n';
        const list = activeReport === 'delayed' ? reportData.delayedProjects || [] : reportData.projects || [];
        list.forEach((p) => {
          csvContent += `"${p.projectId || ''}","${p.title}","${p.category}","${p.projectStatus || p.status}","${
            p.healthStatus || 'On Track'
          }","${p.progress || 0}%","${p.targetDate || ''}","${p.budget || 0}"\n`;
        });
      } else {
        csvContent += 'Employee ID,Full Name,Department,Designation,Status,Skills\n';
        (reportData.employees || []).forEach((e) => {
          csvContent += `"${e.employeeId}","${e.fullName}","${e.department}","${e.designation}","${e.status}","${(
            e.skills || []
          ).join(';')}"\n`;
        });
      }

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `weengineers_${activeReport}_report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert('Error exporting CSV');
    } finally {
      setExporting(false);
    }
  };

  const handlePrintPDF = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[50vh] text-slate-400">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mr-3" />
        <span>Aggregating company telemetry & generating reports...</span>
      </div>
    );
  }

  const summary = reportData.summary || {};
  const projects = reportData.projects || [];
  const delayedProjects = reportData.delayedProjects || [];
  const employees = reportData.employees || [];

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-[#E6C875]" />
            Company Reports & Performance Analytics
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Dynamic operational intelligence, sprint delivery velocities, and exportable executive audits.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            disabled={exporting}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" /> Export CSV / Excel
          </button>
          <button
            onClick={handlePrintPDF}
            className="btn-primary text-xs py-2 px-3.5 font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print / Save PDF
          </button>
        </div>
      </div>

      {/* Top Telemetry KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1">
            Total Projects Tracked
          </span>
          <div className="text-2xl font-black text-white">{summary.totalProjects || 0}</div>
          <span className="text-[11px] text-cyan-400 mt-1 block font-semibold">
            {summary.inProgressProjects || 0} in active production
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-emerald-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 block mb-1">
            Delivery Success Rate
          </span>
          <div className="text-2xl font-black text-emerald-300">{summary.completionRate || 0}%</div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {summary.completedProjects || 0} completed successfully
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-rose-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-rose-400 block mb-1">
            Overdue / Delayed Projects
          </span>
          <div className="text-2xl font-black text-rose-400">{summary.delayedProjectsCount || 0}</div>
          <span className="text-[11px] text-rose-400/80 mt-1 block font-semibold">
            Target SLA past deadline
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-[#E6C875] block mb-1">
            Sprint Task Velocity
          </span>
          <div className="text-2xl font-black text-white">
            {summary.completedTasks || 0} <span className="text-xs text-slate-500 font-normal">/ {summary.totalTasks || 0}</span>
          </div>
          <span className="text-[11px] text-[#E6C875] mt-1 block font-semibold">
            {summary.pendingTasks || 0} pending sprint tasks
          </span>
        </div>
      </div>

      {/* Report Selection Tabs */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto pb-px">
        {[
          { id: 'projects', label: '1. Project Completion & Velocity Report', icon: Briefcase },
          { id: 'delayed', label: `2. Delayed & Risk Projects (${delayedProjects.length})`, icon: AlertTriangle },
          { id: 'employees', label: '3. Employee Performance & Roster Report', icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveReport(tab.id as any)}
              className={`px-4 py-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                activeReport === tab.id
                  ? 'border-[#E6C875] text-[#E6C875]'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Report 1: Project Completion */}
      {activeReport === 'projects' && (
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
          <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
            <h3 className="font-bold text-white text-xs uppercase font-mono tracking-wider">
              Itemized Project Velocity Audit
            </h3>
            <span className="text-xs text-slate-400 font-mono">{projects.length} Total Records</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3 px-4">Project ID</th>
                  <th className="py-3 px-4">Title & Domain</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Project Manager</th>
                  <th className="py-3 px-4">Health Status</th>
                  <th className="py-3 px-4">Progress</th>
                  <th className="py-3 px-4">Deadline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {projects.map((p) => (
                  <tr key={p._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-cyan-300">{p.projectId || 'PRJ'}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{p.title}</div>
                      <div className="text-[10px] text-slate-400">{p.category}</div>
                    </td>
                    <td className="py-3 px-4">{p.clientName || 'Direct'}</td>
                    <td className="py-3 px-4 text-[#E6C875] font-semibold">{p.projectManager || 'Unassigned'}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          p.healthStatus === 'Completed'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                            : p.healthStatus === 'Delayed'
                            ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                            : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                        }`}
                      >
                        {p.healthStatus || 'On Track'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-cyan-400 h-full rounded-full"
                            style={{ width: `${p.progress || 0}%` }}
                          />
                        </div>
                        <span className="font-mono font-bold text-white text-[11px]">{p.progress || 0}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {p.targetDate ? new Date(p.targetDate).toLocaleDateString('en-IN') : 'Open'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Report 2: Delayed Projects */}
      {activeReport === 'delayed' && (
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
          <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
            <h3 className="font-bold text-rose-400 text-xs uppercase font-mono tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Delayed & Overdue Deliverables Report
            </h3>
            <span className="text-xs text-rose-400 font-mono">{delayedProjects.length} Flagged</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
                <tr>
                  <th className="py-3 px-4">Project ID</th>
                  <th className="py-3 px-4">Project Title</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Project Manager</th>
                  <th className="py-3 px-4">Target Deadline</th>
                  <th className="py-3 px-4">Current Progress</th>
                  <th className="py-3 px-4">Days Overdue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {delayedProjects.length > 0 ? (
                  delayedProjects.map((p) => {
                    const diffDays = Math.ceil(
                      (new Date().getTime() - new Date(p.targetDate!).getTime()) / (1000 * 60 * 60 * 24)
                    );
                    return (
                      <tr key={p._id} className="hover:bg-rose-500/[0.03] transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-rose-400">{p.projectId || 'PRJ'}</td>
                        <td className="py-3 px-4 font-bold text-white">{p.title}</td>
                        <td className="py-3 px-4">{p.clientName || 'Direct'}</td>
                        <td className="py-3 px-4 text-[#E6C875] font-semibold">{p.projectManager || 'Unassigned'}</td>
                        <td className="py-3 px-4 text-rose-300 font-mono">
                          {new Date(p.targetDate!).toLocaleDateString('en-IN')}
                        </td>
                        <td className="py-3 px-4 font-bold text-white">{p.progress || 0}%</td>
                        <td className="py-3 px-4 font-bold text-rose-400 font-mono">{diffDays} days past SLA</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-emerald-400">
                      All projects are currently tracking on schedule with zero overdue deliverables!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Report 3: Employees Roster */}
      {activeReport === 'employees' && (
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
          <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
            <h3 className="font-bold text-white text-xs uppercase font-mono tracking-wider">
              Engineering Workforce Competency & Availability Audit
            </h3>
            <span className="text-xs text-slate-400 font-mono">{employees.length} Engineers</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3 px-4">Employee ID</th>
                  <th className="py-3 px-4">Full Name</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Designation</th>
                  <th className="py-3 px-4">Joining Date</th>
                  <th className="py-3 px-4">Skills</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {employees.map((e) => (
                  <tr key={e._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-cyan-300">{e.employeeId}</td>
                    <td className="py-3 px-4 font-bold text-white">{e.fullName}</td>
                    <td className="py-3 px-4">{e.department}</td>
                    <td className="py-3 px-4 text-slate-200">{e.designation}</td>
                    <td className="py-3 px-4 text-slate-400">
                      {new Date(e.joiningDate).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {(e.skills || []).slice(0, 3).map((sk) => (
                          <span
                            key={sk}
                            className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9.5px] font-mono"
                          >
                            {sk}
                          </span>
                        ))}
                        {(e.skills || []).length > 3 && (
                          <span className="text-[10px] text-slate-400">+{e.skills.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

