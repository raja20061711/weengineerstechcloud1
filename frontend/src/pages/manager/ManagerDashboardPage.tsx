import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ProjectItem, TaskItem, EmployeeItem } from '../../types';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Layers,
  CheckCircle2,
  Clock,
  Users,
  Plus,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  Percent,
  Calendar,
  Sparkles,
  ExternalLink,
  X,
  FileText,
  Upload,
} from 'lucide-react';

export const ManagerDashboardPage: React.FC = () => {
  const [data, setData] = useState<{
    projects?: ProjectItem[];
    tasks?: TaskItem[];
    teamMembers?: any[];
    availableEmployees?: EmployeeItem[];
    metrics?: any;
    manager?: any;
  }>({});
  const [loading, setLoading] = useState(true);

  // Quick Task Creation Modal
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [taskPriority, setTaskPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [creatingTask, setCreatingTask] = useState(false);

  const loadManagerData = async () => {
    try {
      const res = await api.getManagerPortalData();
      if (res.success) {
        setData(res);
        if (res.projects && res.projects.length > 0 && !selectedProjectId) {
          setSelectedProjectId(res.projects[0]._id);
        }
      }
    } catch (err) {
      console.error('Failed to load manager dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadManagerData();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle || !selectedProjectId) return;

    setCreatingTask(true);
    try {
      const project = data.projects?.find((p) => p._id === selectedProjectId);
      const res = await api.createTask({
        projectId: selectedProjectId,
        projectTitle: project?.title || 'Managed Project',
        title: taskTitle,
        description: taskDesc || 'Task assigned by Project Manager.',
        assignedEmployeeId: taskAssignee || undefined,
        priority: taskPriority,
        dueDate: taskDueDate || undefined,
      });

      if (res.success) {
        setIsTaskModalOpen(false);
        setTaskTitle('');
        setTaskDesc('');
        setTaskDueDate('');
        await loadManagerData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to create task');
    } finally {
      setCreatingTask(false);
    }
  };

  const handleUpdateStatus = async (taskId: string, newStatus: string) => {
    try {
      const res = await api.updateTaskStatus(taskId, newStatus);
      if (res.success) {
        await loadManagerData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to update task status');
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[50vh] text-slate-400">
        <div className="w-8 h-8 border-4 border-[#E6C875] border-t-transparent rounded-full animate-spin mr-3" />
        <span>Loading Project Manager Command Deck...</span>
      </div>
    );
  }

  const projects = data.projects || [];
  const tasks = data.tasks || [];
  const teamMembers = data.teamMembers || [];
  const availableEmployees = data.availableEmployees || [];
  const metrics = data.metrics || {};

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Top Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E6C875]/10 text-[#E6C875] border border-[#E6C875]/30">
              Assigned Project Manager Console
            </span>
            <span className="text-xs text-slate-500 font-mono">Live Sync</span>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            Welcome, {data.manager?.name || 'Project Manager'}
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Monitor deliverables, assign sprint tasks, track engineer progress, and review milestone completions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsTaskModalOpen(true)}
            className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 cursor-pointer shadow-lg"
          >
            <Plus className="w-3.5 h-3.5" /> Assign New Task
          </button>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1">
            Managed Projects
          </span>
          <div className="text-2xl font-black text-white">{metrics.totalProjects || 0}</div>
          <span className="text-[11px] text-[#E6C875] mt-1 block font-semibold">Active project scopes</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-emerald-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 block mb-1">
            Completed Tasks
          </span>
          <div className="text-2xl font-black text-emerald-300">
            {metrics.completedTasks || 0} <span className="text-xs text-slate-500 font-normal">/ {metrics.totalTasks || 0}</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {metrics.velocityRate || 0}% overall sprint velocity
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-cyan-500/20 shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 block mb-1">
            Tasks in Progress
          </span>
          <div className="text-2xl font-black text-cyan-300">{metrics.activeTasks || 0}</div>
          <span className="text-[11px] text-slate-400 mt-1 block">Actively being worked on</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1">
            Assigned Engineers
          </span>
          <div className="text-2xl font-black text-white">{teamMembers.length}</div>
          <span className="text-[11px] text-slate-400 mt-1 block">Active across project teams</span>
        </div>
      </div>

      {/* Managed Projects Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#E6C875]" /> Authorized Project Pipeline
          </h2>
          <span className="text-xs text-slate-400 font-mono">{projects.length} Total</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((proj) => (
            <div
              key={proj._id}
              className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3.5 hover:border-[#E6C875]/40 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300 font-bold">
                    {proj.projectId || 'PRJ'} &bull; {proj.category}
                  </span>
                  <h3 className="font-bold text-white text-base mt-1.5">{proj.title}</h3>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    proj.healthStatus === 'Completed'
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                      : proj.healthStatus === 'Delayed'
                      ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                      : 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                  }`}
                >
                  {proj.healthStatus || 'On Track'}
                </span>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">Completion</span>
                  <span className="font-bold text-white font-mono">{proj.progress || 0}%</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/[0.08]">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full"
                    style={{ width: `${proj.progress || 0}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                <span className="text-slate-400">
                  {proj.teamMembers?.length || 0} Engineer(s)
                </span>
                <Link
                  to={`/admin/projects/${proj._id}`}
                  className="text-[#E6C875] hover:underline font-bold inline-flex items-center gap-1"
                >
                  Open Board <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sprint Tasks & Quality Review Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Sprint Deliverables & Task Review
            </h2>
            <p className="text-xs text-slate-400">
              Review completed submissions and update project task statuses.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3 px-4">Task ID</th>
                  <th className="py-3 px-4">Task Title & Project</th>
                  <th className="py-3 px-4">Assigned Engineer</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Deadline</th>
                  <th className="py-3 px-4">Status & Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {tasks.map((t) => (
                  <tr key={t._id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-cyan-300">{t.taskId}</td>
                    <td className="py-3 px-4 max-w-sm">
                      <div className="font-bold text-white">{t.title}</div>
                      <div className="text-[10.5px] text-slate-400">{t.projectTitle}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-200">
                        {t.assignedEmployeeName || 'Unassigned'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          t.priority === 'Critical' || t.priority === 'High'
                            ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                            : 'bg-white/5 text-slate-300 border border-white/10'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {t.dueDate ? new Date(t.dueDate).toLocaleDateString('en-IN') : 'Open'}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={t.status}
                        onChange={(e) => handleUpdateStatus(t._id, e.target.value)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold outline-none cursor-pointer border ${
                          t.status === 'Completed'
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : t.status === 'In Progress'
                            ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                            : t.status === 'Under Review' || t.status === 'In Review'
                            ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                            : 'bg-[#121626] text-slate-300 border-white/10'
                        }`}
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Completed">Completed (Approved)</option>
                        <option value="Blocked">Blocked</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Assign Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsTaskModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Assign Sprint Task</h3>
            <p className="text-xs text-slate-400 mb-4">Create and assign work to an engineer.</p>

            <form onSubmit={handleCreateTask} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Project *</label>
                <select
                  required
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                >
                  {projects.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Implement OAuth2 Refresh Token Rotation"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={taskDesc}
                  onChange={(e) => setTaskDesc(e.target.value)}
                  placeholder="Requirements, criteria, acceptance specs..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Assign Engineer</label>
                  <select
                    value={taskAssignee}
                    onChange={(e) => setTaskAssignee(e.target.value)}
                    className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                  >
                    <option value="">Unassigned</option>
                    {availableEmployees.map((emp) => (
                      <option key={emp.employeeId} value={emp.employeeId}>
                        {emp.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Deadline</label>
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsTaskModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingTask}
                  className="btn-primary py-2 px-5 font-bold cursor-pointer"
                >
                  {creatingTask ? 'Assigning...' : 'Assign Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

