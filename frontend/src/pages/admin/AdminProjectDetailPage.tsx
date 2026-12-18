import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../../services/api';
import { ProjectItem, TaskItem, EmployeeItem } from '../../types';
import {
  ArrowLeft,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Users,
  Briefcase,
  FileText,
  Upload,
  Plus,
  ExternalLink,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
  Percent,
  Layers,
  Sparkles,
  DollarSign,
  Download,
  Trash2,
  X,
  Mail,
  Phone,
  Check,
} from 'lucide-react';

export const AdminProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<ProjectItem | null>(null);
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [metrics, setMetrics] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    overdueTasks: 0,
    progress: 0,
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'team' | 'tasks' | 'documents' | 'recommendations'>('overview');

  // Allocation Modal State
  const [isAllocateModalOpen, setIsAllocateModalOpen] = useState(false);
  const [availableEmployees, setAvailableEmployees] = useState<EmployeeItem[]>([]);
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [selectedRole, setSelectedRole] = useState('Full Stack Developer');
  const [responsibilities, setResponsibilities] = useState('');
  const [allocationPct, setAllocationPct] = useState(100);
  const [allocating, setAllocating] = useState(false);

  // Skill Matching State
  const [skillRecommendations, setSkillRecommendations] = useState<any[]>([]);
  const [matchingLoading, setMatchingLoading] = useState(false);

  // Document Upload State
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState<'Requirements' | 'Proposal' | 'Technical' | 'Design' | 'Report' | 'Client' | 'Completion'>('Technical');
  const [docUrl, setDocUrl] = useState('');
  const [savingDoc, setSavingDoc] = useState(false);

  // Quick Task Creation Modal
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [taskPriority, setTaskPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [creatingTask, setCreatingTask] = useState(false);

  const loadProjectData = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await api.getProjectById(id);
      if (res.success && res.project) {
        setProject(res.project);
        setTasks(res.tasks || []);
        if (res.metrics) {
          setMetrics(res.metrics);
        }
      }
    } catch (err) {
      console.error('Failed to load project details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjectData();
  }, [id]);

  // Load employees for allocation
  useEffect(() => {
    api.getEmployees({ status: 'Active' }).then((res) => {
      if (res.success && res.employees) {
        setAvailableEmployees(res.employees);
        if (res.employees.length > 0 && !selectedEmpId) {
          setSelectedEmpId(res.employees[0]._id);
        }
      }
    });
  }, []);

  // Load Skill Recommendations when tab is opened
  const loadSkillMatches = async () => {
    if (!id) return;
    setMatchingLoading(true);
    try {
      const res = await api.intelligentSkillMatch(id);
      if (res.success && res.recommendations) {
        setSkillRecommendations(res.recommendations);
      }
    } catch (err) {
      console.error('Error fetching skill recommendations:', err);
    } finally {
      setMatchingLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'recommendations') {
      loadSkillMatches();
    }
  }, [activeTab, id]);

  const handleAllocate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !selectedEmpId) return;

    setAllocating(true);
    try {
      const res = await api.allocateProjectTeam(project._id, {
        employeeId: selectedEmpId,
        role: selectedRole,
        responsibilities,
        allocationPercentage: allocationPct,
      });
      if (res.success) {
        setIsAllocateModalOpen(false);
        setResponsibilities('');
        await loadProjectData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to allocate team member');
    } finally {
      setAllocating(false);
    }
  };

  const handleQuickAllocateFromMatch = async (empId: string, suggestedRole: string) => {
    if (!project) return;
    try {
      const res = await api.allocateProjectTeam(project._id, {
        employeeId: empId,
        role: suggestedRole || 'Specialist Engineer',
        responsibilities: 'Core Module Engineering',
        allocationPercentage: 100,
      });
      if (res.success) {
        alert('Employee allocated to team successfully!');
        await loadProjectData();
        await loadSkillMatches();
      }
    } catch (err: any) {
      alert(err.message || 'Allocation failed');
    }
  };

  const handleRemoveMember = async (empId: string) => {
    if (!project || !confirm('Are you sure you want to remove this member from the project team?')) return;
    try {
      const res = await api.removeProjectTeamMember(project._id, empId);
      if (res.success) {
        await loadProjectData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to remove member');
    }
  };

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !docName || !docUrl) return;

    setSavingDoc(true);
    try {
      const newDocs = [
        ...(project.documents || []),
        {
          name: docName,
          category: docCategory,
          fileUrl: docUrl,
          uploadedBy: 'Administrator',
          uploadedAt: new Date().toISOString(),
          fileSize: '1.4 MB',
        },
      ];
      const res = await api.updateProject(project._id, { documents: newDocs });
      if (res.success) {
        setIsDocModalOpen(false);
        setDocName('');
        setDocUrl('');
        await loadProjectData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to add document');
    } finally {
      setSavingDoc(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !taskTitle) return;

    setCreatingTask(true);
    try {
      const res = await api.createTask({
        projectId: project._id,
        projectTitle: project.title,
        title: taskTitle,
        description: taskDesc || 'Engineering task deliverable.',
        assignedEmployeeId: taskAssignee || undefined,
        priority: taskPriority,
        dueDate: taskDueDate || undefined,
      });
      if (res.success) {
        setIsTaskModalOpen(false);
        setTaskTitle('');
        setTaskDesc('');
        setTaskDueDate('');
        await loadProjectData();
      }
    } catch (err: any) {
      alert(err.message || 'Failed to create task');
    } finally {
      setCreatingTask(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-slate-400">
        <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-medium">Loading project telemetry and task board...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Project Not Found</h2>
        <p className="text-xs text-slate-400 mb-4">The requested project record could not be located in the database.</p>
        <button onClick={() => navigate('/admin/projects')} className="btn-primary text-xs py-2 px-4">
          Return to Projects
        </button>
      </div>
    );
  }

  // Days remaining calculation
  let daysRemaining: number | null = null;
  if (project.targetDate) {
    const diff = new Date(project.targetDate).getTime() - new Date().getTime();
    daysRemaining = Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects"
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                {project.projectId || 'PRJ-PROD'}
              </span>
              <span className="text-xs text-slate-400 font-mono">&bull; {project.category}</span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight mt-0.5">{project.title}</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsAllocateModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#E6C875] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Users className="w-3.5 h-3.5" /> Allocate Team
          </button>
          <button
            onClick={() => setIsTaskModalOpen(true)}
            className="btn-primary text-xs py-2 px-3.5 font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Create Task
          </button>
          {project.slug && (
            <Link
              to={`/projects/${project.slug}`}
              target="_blank"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
              title="View Public Showcase"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>

      {/* KPI Stat Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-4 rounded-2xl border border-white/[0.08]">
          <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-1">
            Overall Progress
          </span>
          <div className="text-2xl font-black text-cyan-400">{metrics.progress}%</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${metrics.progress}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-4 rounded-2xl border border-white/[0.08]">
          <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 block mb-1">
            Completed Tasks
          </span>
          <div className="text-2xl font-black text-white">
            {metrics.completedTasks} <span className="text-xs text-slate-500 font-normal">/ {metrics.totalTasks}</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Verified deliverables</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-4 rounded-2xl border border-white/[0.08]">
          <span className="text-[10px] font-mono uppercase font-bold text-amber-400 block mb-1">
            Pending / In Progress
          </span>
          <div className="text-2xl font-black text-amber-300">{metrics.pendingTasks}</div>
          <span className="text-[10px] text-slate-400 mt-1 block">In current sprint</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-4 rounded-2xl border border-white/[0.08]">
          <span className="text-[10px] font-mono uppercase font-bold text-rose-400 block mb-1">
            Overdue Tasks
          </span>
          <div className="text-2xl font-black text-rose-400">{metrics.overdueTasks}</div>
          <span className="text-[10px] text-slate-400 mt-1 block">Requires escalation</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-4 rounded-2xl border border-white/[0.08] col-span-2 sm:col-span-1">
          <span className="text-[10px] font-mono uppercase font-bold text-[#E6C875] block mb-1">
            Timeline & Health
          </span>
          <div className="text-sm font-bold text-white flex items-center gap-1.5">
            <span
              className={`w-2 h-2 rounded-full ${
                project.healthStatus === 'Completed'
                  ? 'bg-emerald-400'
                  : project.healthStatus === 'Delayed'
                  ? 'bg-rose-400'
                  : 'bg-cyan-400 animate-pulse'
              }`}
            />
            {project.healthStatus || 'On Track'}
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">
            {daysRemaining !== null
              ? daysRemaining >= 0
                ? `${daysRemaining} day(s) remaining`
                : `${Math.abs(daysRemaining)} day(s) overdue`
              : 'Target deadline open'}
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-white/[0.08] overflow-x-auto pb-px">
        {[
          { id: 'overview', label: 'Project Overview', icon: Layers },
          { id: 'team', label: `Allocated Team (${project.teamMembers?.length || 0})`, icon: Users },
          { id: 'tasks', label: `Sprint Tasks (${tasks.length})`, icon: CheckCircle2 },
          { id: 'documents', label: `Documents (${project.documents?.length || 0})`, icon: FileText },
          { id: 'recommendations', label: 'Intelligent Skill Match', icon: Sparkles },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 text-xs font-bold transition-all border-b-2 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-cyan-400" /> Project Brief & Architecture Scope
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{project.description}</p>
              {project.fullDescription && (
                <div className="pt-3 border-t border-white/[0.06] text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {project.fullDescription}
                </div>
              )}
            </div>

            {/* Required Technologies & Skills */}
            <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                Required Technologies & Engineering Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {(project.requiredSkills?.length ? project.requiredSkills : project.technologies || []).map(
                  (skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-cyan-300 font-mono text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-400" /> {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Client & Meta Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Client Organization
              </h3>
              <div>
                <div className="text-base font-black text-white">{project.clientName || 'Direct Enterprise Client'}</div>
                {project.clientIndustry && (
                  <span className="text-[11px] text-cyan-400 font-semibold">{project.clientIndustry}</span>
                )}
              </div>
              <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/[0.06]">
                {project.clientEmail && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                    <span className="truncate">{project.clientEmail}</span>
                  </div>
                )}
                {project.clientContact && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                    <span>{project.clientContact}</span>
                  </div>
                )}
                {project.budget && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-bold text-white">
                      ₹{project.budget.toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-6 rounded-2xl border border-white/[0.08] shadow-xl space-y-3 text-xs">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Timeline Specifications
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Start Date:</span>
                  <span className="font-semibold text-white">
                    {project.startDate ? new Date(project.startDate).toLocaleDateString('en-IN') : 'Immediate'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Expected Deadline:</span>
                  <span className="font-semibold text-rose-400">
                    {project.targetDate ? new Date(project.targetDate).toLocaleDateString('en-IN') : 'Flexible'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Project Manager:</span>
                  <span className="font-semibold text-[#E6C875]">
                    {project.projectManager || 'Lead Architect'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Team Members & Allocation */}
      {activeTab === 'team' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Allocated Engineering Roster</h2>
              <p className="text-xs text-slate-400">
                Assigned team members, their operational roles, and allocation percentages.
              </p>
            </div>
            <button
              onClick={() => setIsAllocateModalOpen(true)}
              className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Allocate Member
            </button>
          </div>

          {project.teamMembers && project.teamMembers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.teamMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{member.name}</h4>
                      <span className="text-[11px] text-cyan-400 font-semibold">{member.role}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/5 border border-white/10 text-[#E6C875]">
                      {member.allocationPercentage || 100}% Allotment
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {member.responsibilities || 'Responsible for module architecture, review, and QA.'}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                    <span className="text-slate-500 truncate max-w-[170px]">{member.email}</span>
                    <button
                      onClick={() => handleRemoveMember(member.employeeId?._id || member.employeeId)}
                      className="text-rose-400 hover:text-rose-300 p-1 text-xs cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-12 rounded-2xl border border-white/[0.08] text-center space-y-3">
              <Users className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="font-bold text-white text-sm">No Engineers Allocated Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Use the Intelligent Skill Match tab to discover matching engineers or allocate members directly.
              </p>
              <button
                onClick={() => setIsAllocateModalOpen(true)}
                className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> Allocate First Member
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Tasks */}
      {activeTab === 'tasks' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Project Work Breakdown & Tasks</h2>
              <p className="text-xs text-slate-400">
                Tasks assigned under this project with live status tracking.
              </p>
            </div>
            <button
              onClick={() => setIsTaskModalOpen(true)}
              className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Task
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                  <tr>
                    <th className="py-3 px-4">Task ID</th>
                    <th className="py-3 px-4">Title & Description</th>
                    <th className="py-3 px-4">Assigned To</th>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Deadline</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {tasks.length > 0 ? (
                    tasks.map((t) => (
                      <tr key={t._id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-cyan-300">{t.taskId}</td>
                        <td className="py-3 px-4 max-w-sm">
                          <div className="font-bold text-white">{t.title}</div>
                          <div className="text-[11px] text-slate-400 truncate">{t.description}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-semibold text-slate-200">
                            {t.assignedEmployeeName || 'Unassigned'}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              t.priority === 'Critical' || t.priority === 'High' || t.priority === 'Urgent'
                                ? 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                                : 'bg-white/5 text-slate-300 border border-white/10'
                            }`}
                          >
                            {t.priority}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-400">
                          {t.dueDate ? new Date(t.dueDate).toLocaleDateString('en-IN') : 'No deadline'}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              t.status === 'Completed'
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                : t.status === 'In Progress'
                                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                                : 'bg-white/5 text-slate-400 border border-white/10'
                            }`}
                          >
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-500">
                        No tasks registered for this project. Click "Add Task" to create one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Documents */}
      {activeTab === 'documents' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Project Document Vault</h2>
              <p className="text-xs text-slate-400">
                Specifications, architecture diagrams, proposals, and completion sign-offs.
              </p>
            </div>
            <button
              onClick={() => setIsDocModalOpen(true)}
              className="btn-primary text-xs py-2 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Upload Document
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.documents && project.documents.length > 0 ? (
              project.documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/30">
                      {doc.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{doc.fileSize || 'PDF Document'}</span>
                  </div>
                  <h4 className="font-bold text-white text-sm truncate">{doc.name}</h4>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs">
                    <span className="text-slate-400 text-[11px]">
                      {doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleDateString('en-IN') : 'Uploaded'}
                    </span>
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 font-bold inline-flex items-center gap-1"
                    >
                      <Download className="w-3 h-3" /> View / Download
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-gradient-to-br from-[#121626] to-[#0A0D15] p-12 rounded-2xl border border-white/[0.08] text-center space-y-3">
                <FileText className="w-10 h-10 text-slate-500 mx-auto" />
                <h3 className="font-bold text-white text-sm">No Documents Uploaded</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Upload project requirements, contracts, design specs, or completion letters.
                </p>
                <button
                  onClick={() => setIsDocModalOpen(true)}
                  className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload File
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Intelligent Skill Match */}
      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> Intelligent Employee Skill Matching Engine
              </h2>
              <p className="text-xs text-slate-400">
                Automated matching between project requirements and employee skill profiles with workload analysis.
              </p>
            </div>
            <button
              onClick={loadSkillMatches}
              disabled={matchingLoading}
              className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 text-xs font-semibold cursor-pointer"
            >
              {matchingLoading ? 'Recalculating...' : 'Refresh Matches'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillRecommendations.map((emp) => {
              const isAlreadyAllocated = project.teamMembers?.some(
                (m) => (m.employeeId?._id || m.employeeId)?.toString() === emp._id.toString()
              );

              return (
                <div
                  key={emp._id}
                  className="bg-gradient-to-br from-[#121626] to-[#0A0D15] p-5 rounded-2xl border border-white/[0.08] shadow-xl space-y-3 relative overflow-hidden"
                >
                  {/* Top Match Score Banner */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{emp.fullName}</h4>
                      <span className="text-[11px] text-slate-400 block">{emp.designation} &bull; {emp.department}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-cyan-300">{emp.matchPercentage}%</div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase">Skill Match</span>
                    </div>
                  </div>

                  {/* Matching Skills */}
                  <div>
                    <span className="text-[10px] font-mono text-[#E6C875] uppercase block mb-1">
                      Matching Skills ({emp.matchingSkills?.length || 0})
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(emp.matchingSkills || []).map((sk: string) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Workload Indicator */}
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between text-xs">
                    <div>
                      <span className="text-slate-400 text-[10px] block">Current Workload</span>
                      <span className="font-bold text-white">{emp.workloadPercentage}%</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        emp.availability === 'Available'
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                          : emp.availability === 'Allocated'
                          ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {emp.availability}
                    </span>
                  </div>

                  {/* Action */}
                  <div className="pt-2">
                    {isAlreadyAllocated ? (
                      <div className="w-full py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold text-center flex items-center justify-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> Allocated to Project
                      </div>
                    ) : (
                      <button
                        onClick={() => handleQuickAllocateFromMatch(emp._id, emp.designation)}
                        className="w-full py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-md"
                      >
                        Approve & Allocate to Team
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Allocate Team Member Modal */}
      {isAllocateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsAllocateModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Allocate Team Member</h3>
            <p className="text-xs text-slate-400 mb-4">
              Assign an active employee to "{project.title}".
            </p>

            <form onSubmit={handleAllocate} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Select Employee *</label>
                <select
                  required
                  value={selectedEmpId}
                  onChange={(e) => setSelectedEmpId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                >
                  {availableEmployees.map((emp) => (
                    <option key={emp._id} value={emp._id}>
                      {emp.fullName} ({emp.department} - {emp.designation})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Project Role *</label>
                <select
                  required
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                >
                  <option value="Project Manager">Project Manager</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Mobile App Developer">Mobile App Developer</option>
                  <option value="AI/ML Developer">AI/ML Developer</option>
                  <option value="Database Developer">Database Developer</option>
                  <option value="QA Tester">QA Tester</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Responsibilities</label>
                <input
                  type="text"
                  value={responsibilities}
                  onChange={(e) => setResponsibilities(e.target.value)}
                  placeholder="e.g. Lead REST API, Auth security, DB indexing"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Allocation Percentage (%)</label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  step={5}
                  value={allocationPct}
                  onChange={(e) => setAllocationPct(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAllocateModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={allocating}
                  className="btn-primary py-2 px-5 font-bold cursor-pointer"
                >
                  {allocating ? 'Allocating...' : 'Confirm Allocation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {isDocModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsDocModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Upload Project Document</h3>
            <p className="text-xs text-slate-400 mb-4">Attach specification or deliverable documents.</p>

            <form onSubmit={handleAddDocument} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="e.g. Software Architecture Specification V2"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Category *</label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl text-white font-semibold outline-none focus:border-cyan-400"
                >
                  <option value="Requirements">Project Requirements</option>
                  <option value="Proposal">Project Proposal</option>
                  <option value="Technical">Technical Documentation</option>
                  <option value="Design">Design Files & UI Specs</option>
                  <option value="Report">Project Report</option>
                  <option value="Client">Client Documents</option>
                  <option value="Completion">Completion Report & Letter</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">File URL / Storage Link *</label>
                <input
                  type="url"
                  required
                  value={docUrl}
                  onChange={(e) => setDocUrl(e.target.value)}
                  placeholder="https://... or /documents/spec.pdf"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsDocModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDoc}
                  className="btn-primary py-2 px-5 font-bold cursor-pointer"
                >
                  {savingDoc ? 'Saving...' : 'Upload Document'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsTaskModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Add Project Sprint Task</h3>
            <p className="text-xs text-slate-400 mb-4">
              Add task to "{project.title}".
            </p>

            <form onSubmit={handleCreateTask} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Implement Payment Gateway webhook validation"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={taskDesc}
                  onChange={(e) => setTaskDesc(e.target.value)}
                  placeholder="Specific technical criteria and SLA..."
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Assignee</label>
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
                  {creatingTask ? 'Adding...' : 'Add Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
