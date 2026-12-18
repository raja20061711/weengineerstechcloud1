import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ProjectItem, EmployeeItem } from '../../types';
import {
  Users,
  CheckCircle2,
  Plus,
  Trash2,
  Briefcase,
  Search,
  Filter,
  Check,
  X,
  UserCheck,
  Building,
  Shield,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const AdminTeamAllocationPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [allEmployees, setAllEmployees] = useState<any[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [deptFilter, setDeptFilter] = useState<string>('All');

  // Allocation Modal State
  const [allocatingEmp, setAllocatingEmp] = useState<any | null>(null);
  const [selectedRole, setSelectedRole] = useState('Full Stack Developer');
  const [responsibilities, setResponsibilities] = useState('');
  const [allocationPct, setAllocationPct] = useState(100);
  const [savingAllocation, setSavingAllocation] = useState(false);

  // Load Projects and Employees
  useEffect(() => {
    Promise.all([
      api.getAdminProjects().catch(() => ({ success: false, projects: [] })),
      api.getEmployees().catch(() => ({ success: false, employees: [] })),
    ]).then(([projRes, empRes]) => {
      if (projRes.success && projRes.projects) {
        setProjects(projRes.projects);
        if (projRes.projects.length > 0) {
          setSelectedProjectId(projRes.projects[0]._id);
          setSelectedProject(projRes.projects[0]);
        }
      }
      if (empRes.success && empRes.employees) {
        setAllEmployees(empRes.employees);
      }
      setLoading(false);
    });
  }, []);

  // When selected project changes
  useEffect(() => {
    if (!selectedProjectId) return;
    const proj = projects.find((p) => p._id === selectedProjectId);
    setSelectedProject(proj || null);
  }, [selectedProjectId, projects]);

  const handleOpenAllocation = (emp: any) => {
    setAllocatingEmp(emp);
    setSelectedRole(emp.designation || 'Engineering Specialist');
    setResponsibilities(`Core deliverable development for ${selectedProject?.title || 'this project'}.`);
    setAllocationPct(100);
  };

  const handleConfirmAllocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject || !allocatingEmp) return;

    setSavingAllocation(true);
    try {
      const res = await api.allocateProjectTeam(selectedProject._id, {
        employeeId: allocatingEmp._id,
        role: selectedRole,
        responsibilities,
        allocationPercentage: allocationPct,
      });

      if (res.success) {
        setAllocatingEmp(null);
        // Refresh project list
        const refreshedProjects = await api.getAdminProjects();
        if (refreshedProjects.success) {
          setProjects(refreshedProjects.projects);
          const updated = refreshedProjects.projects.find((p) => p._id === selectedProjectId);
          setSelectedProject(updated || null);
        }
      }
    } catch (err: any) {
      alert(err.message || 'Failed to allocate employee to team');
    } finally {
      setSavingAllocation(false);
    }
  };

  const handleRemoveMember = async (employeeId: string) => {
    if (!selectedProject || !confirm('Remove this member from project team?')) return;

    try {
      const res = await api.removeProjectTeamMember(selectedProject._id, employeeId);
      if (res.success) {
        const refreshedProjects = await api.getAdminProjects();
        if (refreshedProjects.success) {
          setProjects(refreshedProjects.projects);
          const updated = refreshedProjects.projects.find((p) => p._id === selectedProjectId);
          setSelectedProject(updated || null);
        }
      }
    } catch (err: any) {
      alert(err.message || 'Failed to remove member');
    }
  };

  if (loading) {
    return (
      <div className="p-16 flex flex-col items-center justify-center min-h-[50vh] text-slate-400">
        <div className="w-10 h-10 border-3 border-cyan-400 border-t-transparent rounded-full animate-spin mb-3" />
        <span className="text-xs font-mono">Loading Team Allocation Directory...</span>
      </div>
    );
  }

  // Filter employees
  const filteredEmployees = allEmployees.filter((emp) => {
    const nameMatch =
      emp.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation?.toLowerCase().includes(search.toLowerCase()) ||
      emp.department?.toLowerCase().includes(search.toLowerCase());
    const deptMatch = deptFilter === 'All' || emp.department === deptFilter;
    return nameMatch && deptMatch;
  });

  const uniqueDepts = ['All', ...Array.from(new Set(allEmployees.map((e) => e.department).filter(Boolean)))];

  const assignedMemberIds = new Set(
    selectedProject?.teamMembers?.map((m) => (m.employeeId?._id || m.employeeId)?.toString()) || []
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto text-slate-100 select-none">
      {/* ── Top Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold mb-1.5">
            <Users className="w-3.5 h-3.5 text-cyan-400" /> PROJECT RESOURCE MANAGEMENT
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
            Project Team Allocation<span className="text-[#D4972C]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Directly select and assign verified company engineers to client deliverables with custom roles and allocation quotas.
          </p>
        </div>

        {/* Project Selector Dropdown */}
        <div className="flex items-center gap-2.5 bg-[#101424] p-2 rounded-2xl border border-white/10 shadow-lg">
          <Briefcase className="w-4 h-4 text-cyan-400 ml-2" />
          <div className="flex flex-col">
            <label className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">Target Project</label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="bg-transparent text-white font-bold text-xs outline-none cursor-pointer pr-4"
            >
              {projects.map((p) => (
                <option key={p._id} value={p._id} className="bg-[#0B0F19] text-white">
                  {p.title} ({p.projectId || 'PRJ'})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── Selected Project Overview Card ── */}
      {selectedProject && (
        <div className="p-5 rounded-3xl bg-gradient-to-br from-[#121626] via-[#0E1322] to-[#0A0D15] border border-white/[0.08] shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
                  {selectedProject.projectId || 'PRJ-PROD'}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold uppercase">
                  {selectedProject.status || 'Active'}
                </span>
              </div>
              <h2 className="text-xl font-black text-white font-sans">{selectedProject.title}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs bg-black/40 px-4 py-2.5 rounded-2xl border border-white/5">
              <div>
                <span className="text-slate-500 block text-[9.5px] font-mono uppercase">Client Organization</span>
                <span className="font-semibold text-slate-200">{selectedProject.clientName || 'Enterprise Partner'}</span>
              </div>
              <div className="h-6 w-px bg-white/10" />
              <div>
                <span className="text-slate-500 block text-[9.5px] font-mono uppercase">Project Manager</span>
                <span className="font-bold text-[#E6C875]">{selectedProject.projectManager || 'Unassigned'}</span>
              </div>
              <div className="h-6 w-px bg-white/10" />
              <div>
                <span className="text-slate-500 block text-[9.5px] font-mono uppercase">Allocated Squad</span>
                <span className="font-bold text-cyan-400 font-mono">
                  {selectedProject.teamMembers?.length || 0} Engineer(s)
                </span>
              </div>
            </div>
          </div>

          {/* Currently Assigned Members Strip */}
          <div className="pt-3 border-t border-white/[0.06]">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              Currently Assigned Project Members:
            </span>

            {(!selectedProject.teamMembers || selectedProject.teamMembers.length === 0) ? (
              <div className="p-4 rounded-2xl bg-black/30 border border-white/5 text-center text-xs text-slate-500">
                No engineers allocated to this project yet. Select members from the directory below to assign.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {selectedProject.teamMembers.map((member, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-[#090D18] border border-cyan-500/25 flex items-center justify-between gap-3 shadow-md"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 text-cyan-300 font-bold text-xs flex items-center justify-center border border-cyan-500/30 flex-shrink-0">
                        {member.name?.charAt(0) || 'E'}
                      </div>
                      <div className="truncate">
                        <div className="font-bold text-white text-xs truncate font-sans">{member.name}</div>
                        <div className="text-[10px] text-cyan-300 truncate font-mono">{member.role}</div>
                        <div className="text-[9px] text-slate-500 font-mono">{member.allocationPercentage || 100}% Quota</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveMember(member.employeeId?._id || member.employeeId)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer flex-shrink-0"
                      title="Remove from project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── All Employees Allocation Directory ── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#0E1322] border border-white/10">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search personnel by name, designation, department..."
              className="w-full pl-10 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {uniqueDepts.map((d) => (
              <button
                key={d}
                onClick={() => setDeptFilter(d as string)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                  deptFilter === d
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'text-slate-400 hover:text-white bg-black/20'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Personnel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredEmployees.map((emp) => {
            const isAssigned = assignedMemberIds.has(emp._id?.toString());

            return (
              <div
                key={emp._id}
                className={`p-4 rounded-3xl border transition-all flex flex-col justify-between space-y-3 ${
                  isAssigned
                    ? 'bg-gradient-to-br from-[#0F1E24] to-[#0A0D15] border-emerald-500/35 shadow-lg'
                    : 'bg-gradient-to-br from-[#121626] to-[#0A0D15] border-white/[0.08] hover:border-cyan-500/40 shadow-md'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-white font-black text-sm flex items-center justify-center">
                      {emp.fullName?.charAt(0) || 'E'}
                    </div>
                    {isAssigned ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                        <Check className="w-3 h-3 stroke-[2.5]" /> Assigned
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-500/10 text-slate-400 border border-white/10">
                        {emp.availability || 'Available'}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="font-bold text-white text-sm font-sans">{emp.fullName}</h4>
                    <p className="text-xs text-cyan-300 font-medium">{emp.designation}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                      <Building className="w-3 h-3 text-slate-500" /> {emp.department}
                    </p>
                  </div>

                  {emp.skills && emp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {emp.skills.slice(0, 3).map((sk: string) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded text-[9.5px] font-mono bg-black/40 text-slate-300 border border-white/5"
                        >
                          {sk}
                        </span>
                      ))}
                      {emp.skills.length > 3 && (
                        <span className="text-[9px] font-mono text-slate-500 self-center">
                          +{emp.skills.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-white/5">
                  {isAssigned ? (
                    <button
                      onClick={() => handleRemoveMember(emp._id)}
                      className="w-full py-2 rounded-xl text-xs font-bold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove from Project
                    </button>
                  ) : (
                    <button
                      onClick={() => handleOpenAllocation(emp)}
                      className="w-full py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" /> Allocate to Project
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Allocation Modal ── */}
      {allocatingEmp && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-cyan-500/40 max-w-md w-full p-6 sm:p-7 shadow-2xl relative text-slate-100 space-y-4">
            <button
              onClick={() => setAllocatingEmp(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                PROJECT ALLOCATION
              </span>
              <h3 className="text-xl font-black text-white font-sans">Allocate {allocatingEmp.fullName}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Target Project: <span className="text-white font-bold">{selectedProject.title}</span>
              </p>
            </div>

            <form onSubmit={handleConfirmAllocation} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Project Role</label>
                <input
                  type="text"
                  required
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  placeholder="e.g. Lead Full-Stack Architect"
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assigned Responsibilities</label>
                <textarea
                  rows={3}
                  value={responsibilities}
                  onChange={(e) => setResponsibilities(e.target.value)}
                  placeholder="Describe sprint deliverables and modules owned..."
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-300">Allocation Quota Percentage</label>
                  <span className="text-cyan-300 font-mono font-bold">{allocationPct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={10}
                  value={allocationPct}
                  onChange={(e) => setAllocationPct(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAllocatingEmp(null)}
                  className="px-4 py-2 text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingAllocation}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg cursor-pointer"
                >
                  {savingAllocation ? 'Allocating...' : 'Confirm Allocation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTeamAllocationPage;
