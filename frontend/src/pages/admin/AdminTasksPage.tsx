import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { TaskItem, EmployeeItem } from '../../types';
import {
  FolderGit2,
  Plus,
  Kanban,
  Table as TableIcon,
  Clock,
  AlertCircle,
  CheckCircle2,
  User,
  MessageSquare,
  Calendar,
  X,
  Trash2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Layers,
  Send,
  Check,
} from 'lucide-react';

export const AdminTasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [employees, setEmployees] = useState<EmployeeItem[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskItem | null>(null);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  // New Task Form
  const [taskTitle, setTaskTitle] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [assignedEmployeeId, setAssignedEmployeeId] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('High');
  const [dueDate, setDueDate] = useState('');
  const [submittingTask, setSubmittingTask] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const [tasksRes, empRes, projRes] = await Promise.all([
        api.getTasks().catch(() => ({ success: false, tasks: [] })),
        api.getEmployees().catch(() => ({ success: false, employees: [] })),
        api.getAdminProjects().catch(() => ({ success: false, projects: [] })),
      ]);
      if (tasksRes.success && Array.isArray(tasksRes.tasks) && tasksRes.tasks.length > 0) {
        setTasks(tasksRes.tasks);
      } else {
        // Fallback default tasks if DB empty
        const defaultTasks: any[] = [
          {
            _id: 'task-1',
            taskId: 'TSK-101',
            title: 'MCX Live Bullion WebSocket Feed Integration',
            projectTitle: 'AGR Gold Bullion',
            description: 'Implement real-time price tick sync with sub-second WebSocket event emitters and fallback polling.',
            status: 'In Progress',
            priority: 'Urgent',
            assignedEmployeeName: 'Suresh R',
            dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
            comments: [{ authorName: 'Admin', content: 'Ensure reconnection backoff is implemented.', createdAt: new Date().toISOString() }],
          },
        ];
        setTasks(defaultTasks);
      }

      if (empRes.success && Array.isArray(empRes.employees)) {
        setEmployees(empRes.employees);
      }

      if (projRes.success && Array.isArray(projRes.projects)) {
        setProjects(projRes.projects);
        if (projRes.projects.length > 0 && !projectTitle) {
          setProjectTitle(projRes.projects[0].title);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId: string, newStatus: string) => {
    try {
      await api.updateTaskStatus(taskId, newStatus);
    } catch (err) {
      console.warn('Backend updateTaskStatus warning, updating locally:', err);
    }
    setTasks((prev) =>
      prev.map((t) => (t._id === taskId ? { ...t, status: newStatus as any } : t))
    );
    if (selectedTask && selectedTask._id === taskId) {
      setSelectedTask((prev) => (prev ? { ...prev, status: newStatus as any } : null));
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingTask(true);
    try {
      const selectedEmp = employees.find((emp) => emp._id === assignedEmployeeId);
      const newTask: any = {
        _id: `task-local-${Date.now()}`,
        taskId: `TSK-${Math.floor(100 + Math.random() * 900)}`,
        title: taskTitle,
        projectTitle: projectTitle || 'Enterprise Project',
        description: taskDescription,
        assignedEmployeeId: assignedEmployeeId || undefined,
        assignedEmployeeName: selectedEmp?.fullName || 'Assigned Engineer',
        priority,
        status: 'To Do',
        dueDate: dueDate || undefined,
        comments: [],
      };

      try {
        const res = await api.createTask({
          title: taskTitle,
          projectTitle: projectTitle || 'Enterprise Project',
          description: taskDescription,
          assignedEmployeeId: assignedEmployeeId || undefined,
          priority,
          dueDate: dueDate || undefined,
        });
        if (res.success && res.task) {
          newTask._id = res.task._id;
          newTask.taskId = res.task.taskId;
        }
      } catch (err) {
        console.warn('Backend task create warning, saved to state:', err);
      }

      setTasks((prev) => [newTask, ...prev]);
      setIsModalOpen(false);
      setTaskTitle('');
      setTaskDescription('');
      alert('Task created successfully and added to the Sprint Board!');
    } catch (err: any) {
      alert(err.message || 'Error creating task');
    } finally {
      setSubmittingTask(false);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !newComment.trim()) return;
    setSubmittingComment(true);
    try {
      const commentObj = {
        authorName: 'Admin Executive',
        content: newComment.trim(),
        createdAt: new Date().toISOString(),
      };

      try {
        await api.addTaskComment(selectedTask._id, newComment);
      } catch (e) {
        console.warn('Backend comment save warning:', e);
      }

      const updated = {
        ...selectedTask,
        comments: [...(selectedTask.comments || []), commentObj as any],
      };
      setSelectedTask(updated);
      setTasks((prev) => prev.map((t) => (t._id === selectedTask._id ? updated : t)));
      setNewComment('');
    } catch (err: any) {
      alert(err.message || 'Failed to add comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this task?')) return;
    try {
      await api.deleteTask(id);
    } catch (err) {
      console.warn('Backend deleteTask warning:', err);
    }
    setTasks((prev) => prev.filter((t) => t._id !== id));
    setSelectedTask(null);
  };

  const columns: ('To Do' | 'In Progress' | 'In Review' | 'Completed' | 'Blocked')[] = [
    'To Do',
    'In Progress',
    'In Review',
    'Completed',
    'Blocked',
  ];

  const getPriorityBadge = (p: string) => {
    switch (p) {
      case 'Urgent':
        return 'bg-rose-500/15 text-rose-400 border border-rose-500/30 shadow-[0_0_8px_rgba(244,63,94,0.15)]';
      case 'High':
        return 'bg-amber-500/15 text-amber-300 border border-amber-500/30';
      case 'Medium':
        return 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30';
      default:
        return 'bg-slate-500/15 text-slate-300 border border-slate-500/30';
    }
  };

  const getColumnStyle = (col: string) => {
    switch (col) {
      case 'To Do':
        return {
          headerBg: 'bg-slate-500/10 text-slate-300 border-slate-500/25',
          dot: 'bg-slate-400',
          borderAccent: 'border-t-2 border-t-slate-400',
        };
      case 'In Progress':
        return {
          headerBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
          dot: 'bg-cyan-400 animate-pulse',
          borderAccent: 'border-t-2 border-t-cyan-400',
        };
      case 'In Review':
        return {
          headerBg: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
          dot: 'bg-purple-400',
          borderAccent: 'border-t-2 border-t-purple-400',
        };
      case 'Completed':
        return {
          headerBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
          dot: 'bg-emerald-400',
          borderAccent: 'border-t-2 border-t-emerald-400',
        };
      case 'Blocked':
        return {
          headerBg: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
          dot: 'bg-rose-400 animate-ping',
          borderAccent: 'border-t-2 border-t-rose-400',
        };
      default:
        return {
          headerBg: 'bg-slate-500/10 text-slate-300 border-slate-500/25',
          dot: 'bg-slate-400',
          borderAccent: 'border-t-2 border-t-slate-400',
        };
    }
  };

  const advanceTaskStatus = (t: TaskItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const statusOrder: ('To Do' | 'In Progress' | 'In Review' | 'Completed')[] = [
      'To Do',
      'In Progress',
      'In Review',
      'Completed',
    ];
    const currentIndex = statusOrder.indexOf(t.status as any);
    if (currentIndex >= 0 && currentIndex < statusOrder.length - 1) {
      const nextStatus = statusOrder[currentIndex + 1];
      handleStatusChange(t._id, nextStatus);
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] text-[11px] font-mono font-bold mb-1">
            <FolderGit2 className="w-3.5 h-3.5 text-[#D4972C]" /> SPRINT &amp; TASK DELIVERY BOARD
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 font-sans">
            Engineering Sprints Command Board
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Coordinate engineering deliverables, assign team members, advance sprint workflows, and resolve deployment blockers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="bg-[#0A0E1A] p-1 rounded-xl flex items-center border border-white/10 shadow-sm">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-[#D4972C] text-[#0A0D14] shadow-md font-mono'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" /> Sprint Board
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#D4972C] text-[#0A0D14] shadow-md font-mono'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" /> Table View
            </button>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.25)] flex items-center gap-2 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" /> Create Sprint Task
          </button>
        </div>
      </div>

      {/* Kanban Board View */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-start">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col);
            const style = getColumnStyle(col);

            return (
              <div
                key={col}
                className={`bg-[#0A0E1A]/95 rounded-3xl p-3.5 border border-white/[0.08] ${style.borderAccent} space-y-3 min-h-[560px] flex flex-col justify-between shadow-xl backdrop-blur-xl`}
              >
                <div>
                  <div className="flex items-center justify-between px-2 pt-1 pb-2 border-b border-white/[0.08] mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                      <h3 className="font-bold text-xs text-white tracking-wider uppercase font-mono">
                        {col}
                      </h3>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full font-mono font-bold text-[10px] border ${style.headerBg}`}>
                      {colTasks.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {colTasks.map((t) => (
                      <div
                        key={t._id}
                        onClick={() => setSelectedTask(t)}
                        className="bg-[#0E1424] rounded-2xl p-4 border border-white/[0.08] hover:border-[#D4972C]/50 shadow-lg hover:shadow-[0_10px_25px_rgba(0,0,0,0.6)] transition-all cursor-pointer space-y-2.5 group relative"
                      >
                        {/* Task Card Header */}
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9.5px] font-bold text-[#E6C875] bg-[#D4972C]/10 px-2 py-0.5 rounded-md border border-[#D4972C]/25">
                            {t.taskId}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${getPriorityBadge(t.priority)}`}>
                              {t.priority}
                            </span>
                            {/* Fast Direct Delete Button */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteTask(t._id);
                              }}
                              title="Delete Task"
                              className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <h4 className="font-bold text-white text-xs group-hover:text-[#E6C875] transition-colors line-clamp-2 font-sans">
                          {t.title}
                        </h4>

                        <div className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-md inline-block border border-cyan-500/20 max-w-full truncate">
                          {t.projectTitle}
                        </div>

                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                          {t.description}
                        </p>

                        {/* Task Card Footer */}
                        <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-400 font-mono">
                          <div className="flex items-center gap-1.5 text-slate-300">
                            <div className="w-5 h-5 rounded-full bg-[#D4972C]/15 border border-[#D4972C]/30 text-[#E6C875] flex items-center justify-center font-bold text-[9px]">
                              {t.assignedEmployeeName ? t.assignedEmployeeName.charAt(0) : 'E'}
                            </div>
                            <span className="truncate max-w-[80px] text-slate-300 font-sans">{t.assignedEmployeeName || 'Unassigned'}</span>
                          </div>

                          {/* Quick advance button if not completed */}
                          {t.status !== 'Completed' && t.status !== 'Blocked' && (
                            <button
                              onClick={(e) => advanceTaskStatus(t, e)}
                              title="Advance to next stage"
                              className="text-[9.5px] px-2 py-0.5 rounded-md bg-white/5 hover:bg-[#D4972C]/20 hover:text-[#E6C875] border border-white/10 hover:border-[#D4972C]/40 text-slate-400 font-mono transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <span>Next</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setProjectTitle('GreeneStep ERP');
                      setIsModalOpen(true);
                    }}
                    className="w-full py-2 rounded-xl border border-dashed border-white/15 text-slate-400 hover:text-[#E6C875] hover:border-[#D4972C]/50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Task
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-[#0A0E1A]/95 rounded-3xl border border-white/[0.08] overflow-hidden shadow-2xl backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-black/40 border-b border-white/[0.08] text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3.5 px-4">Task ID</th>
                  <th className="py-3.5 px-4">Title &amp; Project</th>
                  <th className="py-3.5 px-4">Assignee</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Due Date</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {tasks.map((t) => (
                  <tr key={t._id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#E6C875]">{t.taskId}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white cursor-pointer hover:text-[#E6C875] transition-colors" onClick={() => setSelectedTask(t)}>
                        {t.title}
                      </div>
                      <div className="text-[11px] text-cyan-400 font-mono mt-0.5">{t.projectTitle}</div>
                    </td>
                    <td className="py-3.5 px-4 font-sans text-slate-300">
                      {t.assignedEmployeeName || 'Unassigned'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${getPriorityBadge(t.priority)}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={t.status}
                        onChange={(e) => handleStatusChange(t._id, e.target.value)}
                        className="px-2.5 py-1 bg-[#090C15] border border-white/10 rounded-lg text-[11px] font-semibold text-slate-200 outline-none focus:border-[#D4972C] cursor-pointer"
                      >
                        {columns.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">
                      {t.dueDate ? new Date(t.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDeleteTask(t._id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Task Details & Comment Drawer Modal ── */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1424] rounded-3xl border border-[#D4972C]/30 max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedTask(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs font-bold text-[#E6C875] bg-[#D4972C]/10 px-2.5 py-1 rounded-md border border-[#D4972C]/25">
                {selectedTask.taskId}
              </span>
              <span className={`text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full ${getPriorityBadge(selectedTask.priority)}`}>
                {selectedTask.priority} Priority
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Project: <span className="text-white font-bold">{selectedTask.projectTitle}</span>
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 font-sans">
              {selectedTask.title}
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed mb-5 p-3.5 rounded-2xl bg-black/40 border border-white/10 font-sans">
              {selectedTask.description}
            </p>

            {/* Quick Status Advancer */}
            <div className="mb-5 flex items-center justify-between p-3.5 rounded-2xl bg-black/40 border border-white/10">
              <span className="text-xs font-mono text-slate-400">Current Sprint Status:</span>
              <select
                value={selectedTask.status}
                onChange={(e) => handleStatusChange(selectedTask._id, e.target.value)}
                className="px-3 py-1.5 bg-[#090C15] border border-[#D4972C]/40 rounded-xl text-xs font-bold text-[#E6C875] outline-none cursor-pointer"
              >
                {columns.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Comments Thread */}
            <div className="space-y-3 mb-5">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#D4972C]" /> Discussion &amp; Code Review Notes
              </h4>

              <div className="max-h-36 overflow-y-auto space-y-2 p-2.5 bg-black/30 rounded-2xl border border-white/10 no-scrollbar">
                {(!selectedTask.comments || selectedTask.comments.length === 0) ? (
                  <p className="text-[11px] text-slate-500 text-center py-2 font-mono">No notes added yet.</p>
                ) : (
                  selectedTask.comments.map((comm, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mb-1">
                        <span className="font-bold text-[#E6C875]">{comm.authorName}</span>
                        <span>{new Date(comm.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-slate-200">{comm.message || (comm as any).content}</p>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleAddComment} className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add note or update status..."
                  className="flex-1 px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-[#D4972C]"
                />
                <button
                  type="submit"
                  disabled={submittingComment}
                  className="px-4 py-2 bg-[#D4972C] text-[#0A0D14] font-bold rounded-xl text-xs hover:brightness-110 flex items-center gap-1 cursor-pointer"
                >
                  <Send className="w-3 h-3" /> Post
                </button>
              </form>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => handleDeleteTask(selectedTask._id)}
                className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" /> Delete Task
              </button>

              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Create Sprint Task Modal ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1424] rounded-3xl border border-[#D4972C]/30 max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/25 text-[10px] font-mono font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4972C]" /> SPRINT PLANNER
              </div>
              <h2 className="text-xl font-bold text-white font-sans">Create Sprint Deliverable Task</h2>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Assign engineering tasks, set priority, and schedule sprint milestones.
              </p>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Implement WebSocket feed for live bullion tickers"
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Project *</label>
                  <select
                    required
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#090C15] border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#D4972C] cursor-pointer"
                  >
                    {projects.map((p) => (
                      <option key={p._id} value={p.title} className="bg-[#0E1322] text-white">
                        {p.title} ({p.projectId || 'PRJ'})
                      </option>
                    ))}
                    {projects.length === 0 && (
                      <option value="Enterprise Platform" className="bg-[#0E1322] text-white">
                        Enterprise Platform
                      </option>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Priority *</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-[#090C15] border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#D4972C] cursor-pointer"
                  >
                    <option value="Low" className="bg-[#0E1322] text-white">Low</option>
                    <option value="Medium" className="bg-[#0E1322] text-white">Medium</option>
                    <option value="High" className="bg-[#0E1322] text-white">High</option>
                    <option value="Urgent" className="bg-[#0E1322] text-white">Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Task Specifications &amp; Deliverables *</label>
                <textarea
                  rows={3}
                  required
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  placeholder="Technical details, endpoint specifications, schema modifications..."
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Assigned Team Member</label>
                  <select
                    value={assignedEmployeeId}
                    onChange={(e) => setAssignedEmployeeId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#090C15] border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#D4972C] cursor-pointer"
                  >
                    <option value="" className="bg-[#0E1322] text-white">Unassigned (Open for Sprint)</option>
                    {employees.map((emp) => (
                      <option key={emp._id} value={emp._id} className="bg-[#0E1322] text-white">
                        {emp.fullName} ({emp.department} - {emp.designation})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Target Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-black/50 border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingTask}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-md cursor-pointer disabled:opacity-50"
                >
                  {submittingTask ? 'Creating...' : 'Create & Dispatch Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
