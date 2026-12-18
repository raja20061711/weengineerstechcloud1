import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { ProjectItem } from '../../types';
import { REAL_CLIENT_PROJECTS, RealClientProject } from '../ProjectsPage';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Star,
  ExternalLink,
  X,
  Upload,
  CheckCircle,
  Briefcase,
  Layers,
  Sparkles,
  ShieldCheck,
  Check,
  Image as ImageIcon,
} from 'lucide-react';

export const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Web Applications',
    clientIndustry: 'ERP, AI & Automation',
    badge: 'WEB APPLICATION',
    description: '',
    technologies: 'React, Node.js, TypeScript, Tailwind CSS',
    deliverables: 'Architecture Scope, High-Performance API, Cloud Telemetry',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    liveUrl: '',
    status: 'published',
    isFeatured: true,
  });
  const [saving, setSaving] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminProjects({
        status: statusFilter !== 'all' ? statusFilter : undefined,
        search: search.trim() || undefined,
      });

      if (res.success && Array.isArray(res.projects) && res.projects.length > 0) {
        setProjects(res.projects);
      } else {
        // Fallback / Initial Seed view with existing Real Projects
        const localList = localStorage.getItem('wet_custom_admin_projects');
        if (localList) {
          setProjects(JSON.parse(localList));
        } else {
          setProjects(REAL_CLIENT_PROJECTS);
          localStorage.setItem('wet_custom_admin_projects', JSON.stringify(REAL_CLIENT_PROJECTS));
        }
      }
    } catch (err) {
      console.warn('Backend projects fetch fallback to local:', err);
      const localList = localStorage.getItem('wet_custom_admin_projects');
      if (localList) {
        setProjects(JSON.parse(localList));
      } else {
        setProjects(REAL_CLIENT_PROJECTS);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) {
      fetchProjects();
      return;
    }
    const q = search.toLowerCase();
    setProjects((prev) =>
      prev.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.clientIndustry?.toLowerCase().includes(q)
      )
    );
  };

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Web Applications',
      clientIndustry: 'Enterprise Software & Cloud',
      badge: 'WEB APPLICATION',
      description: '',
      technologies: 'React, TypeScript, Node.js, Docker, Tailwind CSS',
      deliverables: 'Enterprise Architecture, Live Cloud Telemetry, High-Performance APIs',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      liveUrl: '',
      status: 'published',
      isFeatured: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (p: any) => {
    setEditingProject(p);
    setFormData({
      title: p.title || '',
      slug: p.slug || '',
      category: p.category || 'Web Applications',
      clientIndustry: p.clientIndustry || '',
      badge: p.badge || 'ENTERPRISE PRODUCTION',
      description: p.description || '',
      technologies: Array.isArray(p.technologies) ? p.technologies.join(', ') : p.technologies || '',
      deliverables: Array.isArray(p.deliverables) ? p.deliverables.join(', ') : p.deliverables || '',
      imageUrl: p.imageUrl || p.thumbnailUrl || '',
      liveUrl: p.liveUrl || '',
      status: p.status || 'published',
      isFeatured: p.isFeatured !== false,
    });
    setModalOpen(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setFormData((prev) => ({ ...prev, imageUrl: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const techArray = formData.technologies
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const delivArray = formData.deliverables
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const generatedSlug =
        formData.slug ||
        formData.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '');

      const newProjectObj: any = {
        _id: editingProject?._id || `proj-custom-${Date.now()}`,
        id: editingProject?.id || `proj-custom-${Date.now()}`,
        title: formData.title,
        slug: generatedSlug,
        category: formData.category,
        clientIndustry: formData.clientIndustry,
        badge: formData.badge,
        badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
        description: formData.description,
        fullOverview: formData.description,
        technologies: techArray,
        deliverables: delivArray,
        imageUrl: formData.imageUrl,
        thumbnailUrl: formData.imageUrl,
        liveUrl: formData.liveUrl,
        status: formData.status,
        isFeatured: formData.isFeatured,
      };

      // Try backend save
      try {
        if (editingProject && editingProject._id && !editingProject._id.startsWith('proj-custom')) {
          await api.updateProject(editingProject._id, newProjectObj);
        } else {
          await api.createProject(newProjectObj);
        }
      } catch (beErr) {
        console.warn('Backend API save warning, saving locally:', beErr);
      }

      // Sync to local project store so public site updates immediately
      const currentList: any[] = JSON.parse(
        localStorage.getItem('wet_custom_admin_projects') || JSON.stringify(REAL_CLIENT_PROJECTS)
      );

      let updatedList: any[];
      if (editingProject) {
        updatedList = currentList.map((item) =>
          item.id === editingProject.id || item._id === editingProject._id ? newProjectObj : item
        );
      } else {
        updatedList = [newProjectObj, ...currentList];
      }

      localStorage.setItem('wet_custom_admin_projects', JSON.stringify(updatedList));
      setProjects(updatedList);
      setModalOpen(false);
      alert(`Project "${formData.title}" saved successfully! Updated across 3D Book & Portfolio.`);
    } catch (err: any) {
      alert(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (projectItem: any) => {
    const id = projectItem._id || projectItem.id;
    if (!confirm(`Are you sure you want to permanently delete "${projectItem.title}"?`)) return;

    try {
      if (projectItem._id && !projectItem._id.startsWith('proj-custom') && !projectItem._id.startsWith('proj-')) {
        await api.deleteProject(projectItem._id);
      }
    } catch (err) {
      console.warn('Backend delete warning:', err);
    }

    const currentList: any[] = JSON.parse(
      localStorage.getItem('wet_custom_admin_projects') || JSON.stringify(REAL_CLIENT_PROJECTS)
    );
    const updatedList = currentList.filter((item) => item.id !== id && item._id !== id);
    localStorage.setItem('wet_custom_admin_projects', JSON.stringify(updatedList));
    setProjects(updatedList);
    alert(`Project "${projectItem.title}" deleted.`);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 text-slate-100 max-w-7xl mx-auto">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[11px] font-mono font-bold mb-1">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" /> REAL CLIENT PORTFOLIO CONTROL
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 font-sans">
            Projects Portfolio &amp; 3D Showcase Studio
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Add, update, and remove client projects. Changes reflect instantly on the public 3D Showcase and Portfolio pages.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin/team-allocation"
            className="px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 shadow-md flex items-center gap-1.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Team Allocation
          </Link>
          <button
            onClick={openCreateModal}
            className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg flex items-center gap-2 cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" /> Add New Project
          </button>
        </div>
      </div>

      {/* Stats Quick Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Live Deliverables</span>
            <span className="text-xl font-extrabold text-cyan-400 font-mono mt-0.5 block">{projects.length}</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Briefcase className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Luxury E-Commerce</span>
            <span className="text-xl font-extrabold text-[#E6C875] font-mono mt-0.5 block">
              {projects.filter(p => p.category?.toLowerCase().includes('commerce') || p.category?.toLowerCase().includes('gold')).length}
            </span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/20 flex items-center justify-center text-[#E6C875]">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Cloud &amp; Platforms</span>
            <span className="text-xl font-extrabold text-indigo-400 font-mono mt-0.5 block">
              {projects.filter(p => p.category?.toLowerCase().includes('cloud') || p.category?.toLowerCase().includes('web')).length}
            </span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#121727] to-[#0A0D16] border border-white/[0.08] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Active Showcase</span>
            <span className="text-xl font-extrabold text-emerald-400 font-mono mt-0.5 block">100% Sync</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Check className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#0E1322]/80 backdrop-blur-md rounded-2xl border border-white/[0.08] p-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by title, industry, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-black/40 border border-white/[0.08] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
          />
        </form>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          {['all', 'Web Applications', 'Cloud & Data Platforms', 'Gold & FinTech', 'Luxury E-Commerce'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                if (cat === 'all') fetchProjects();
                else {
                  setProjects((prev) => prev.filter((p) => p.category === cat));
                }
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/[0.08] text-slate-300 hover:text-[#E6C875] hover:border-[#D4972C]/40 transition-colors cursor-pointer"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid / Cards */}
      {loading ? (
        <div className="p-16 text-center text-slate-400 text-xs">
          <div className="w-6 h-6 border-2 border-[#D4972C] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Loading project portfolio...
        </div>
      ) : projects.length === 0 ? (
        <div className="p-16 text-center text-slate-400 text-xs bg-[#0E1322] rounded-3xl border border-white/[0.08]">
          No projects found. Click "Add New Project" to add your first client deliverable.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div
              key={proj._id || proj.id}
              className="group rounded-3xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-[#121626] to-[#0A0D15] hover:border-[#D4972C]/50 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative w-full h-44 bg-[#090C15] overflow-hidden border-b border-white/[0.08]">
                  <img
                    src={proj.imageUrl || proj.thumbnailUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1322] via-transparent to-black/40" />

                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-[#E6C875] bg-[#D4972C]/20 border border-[#D4972C]/30 backdrop-blur-md shadow-md">
                      {proj.badge || 'PRODUCTION LIVE'}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(proj)}
                      className="p-1.5 rounded-lg bg-black/70 hover:bg-[#D4972C] text-slate-300 hover:text-[#0A0D14] border border-white/20 transition-all cursor-pointer"
                      title="Edit Project"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(proj)}
                      className="p-1.5 rounded-lg bg-black/70 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/30 transition-all cursor-pointer"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#E6C875] mb-1">
                    <span>{proj.category}</span>
                    <span className="text-slate-400">{proj.clientIndustry}</span>
                  </div>

                  <h3 className="text-lg font-black text-white group-hover:text-[#E6C875] transition-colors mb-2">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4">
                    {proj.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {(Array.isArray(proj.technologies) ? proj.technologies : []).slice(0, 4).map((tech: string) => (
                      <span key={tech} className="px-2 py-0.5 rounded-md text-[10px] bg-white/5 border border-white/[0.08] text-slate-300 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-5 pb-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                <Link
                  to={`/admin/projects/${proj._id || proj.id}`}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" /> Details &amp; Tasks
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEditModal(proj)}
                    className="text-xs font-bold text-[#E6C875] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit2 className="w-3 h-3" /> Edit
                  </button>

                  <button
                    onClick={() => handleDelete(proj)}
                    className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Add / Edit Project Modal ── */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#D4972C]/40 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/30 text-[10px] font-mono font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#E6C875]" /> PORTFOLIO CMS
              </div>
              <h2 className="text-xl font-bold text-white">
                {editingProject ? 'Edit Client Project Scope' : 'Add New Client Deliverable'}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Project will be displayed on the public site and in the 3D Book Showcase.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. GreeneStep Intelligent ERP"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-[#090C15] border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  >
                    <option value="Web Applications">Web Applications</option>
                    <option value="Cloud & Data Platforms">Cloud & Data Platforms</option>
                    <option value="Gold & FinTech">Gold & FinTech</option>
                    <option value="Luxury E-Commerce">Luxury E-Commerce</option>
                    <option value="AI & Automation">AI & Automation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Client Industry / Domain *</label>
                  <input
                    type="text"
                    required
                    value={formData.clientIndustry}
                    onChange={(e) => setFormData({ ...formData, clientIndustry: e.target.value })}
                    placeholder="e.g. ERP, AI & Automation"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Badge Tag *</label>
                  <input
                    type="text"
                    required
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value.toUpperCase() })}
                    placeholder="e.g. WEB APPLICATION"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C] font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description (Architecture Scope) *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Concise overview of engineering deliverable and operational impact..."
                  className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              {/* Image Upload & Preview */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-semibold text-slate-300">Project Thumbnail Image</label>
                  <label className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#E6C875] cursor-pointer inline-flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-[#E6C875]" /> Upload File
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>

                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="Or paste external image URL: https://..."
                  className="w-full px-3 py-2 bg-black/60 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C] font-mono text-[11px]"
                />

                {formData.imageUrl && (
                  <div className="w-full h-32 rounded-xl overflow-hidden border border-white/10 relative">
                    <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded bg-black/80 text-[#E6C875]">
                      Live Preview
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Technologies (Comma separated)</label>
                  <input
                    type="text"
                    value={formData.technologies}
                    onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                    placeholder="React, TypeScript, Node.js, Docker"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Live URL (Optional)</label>
                  <input
                    type="url"
                    value={formData.liveUrl}
                    onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C] font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Key Deliverables (Comma separated)</label>
                <input
                  type="text"
                  value={formData.deliverables}
                  onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
                  placeholder="Enterprise Real-Time Telemetry, Automated Inventory Engine, High-Throughput REST APIs"
                  className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save & Publish Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
