import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { ServiceItem } from '../../types';
import { Layers, Plus, Edit2, Trash2, CheckCircle, X, Globe } from 'lucide-react';

export const AdminServicesPage: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    shortDescription: '',
    fullDescription: '',
    icon: 'Layers',
    benefits: '',
    technologies: '',
    isPublished: true,
  });

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminServices();
      if (res.success) setServices(res.services);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openEdit = (s: ServiceItem) => {
    setEditingService(s);
    setFormData({
      title: s.title,
      slug: s.slug,
      shortDescription: s.shortDescription,
      fullDescription: s.fullDescription,
      icon: s.icon,
      benefits: (s.benefits || []).join('\n'),
      technologies: (s.technologies || []).join(', '),
      isPublished: s.isPublished,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = {
        ...formData,
        benefits: formData.benefits.split('\n').map((b) => b.trim()).filter(Boolean),
        technologies: formData.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      };

      if (editingService) {
        await api.updateService(editingService._id, payload);
      } else {
        await api.createService(payload);
      }
      setModalOpen(false);
      fetchServices();
    } catch (err: any) {
      alert(err.message || 'Failed to save service.');
    }
  };

  const togglePublish = async (s: ServiceItem) => {
    try {
      await api.updateService(s._id, { isPublished: !s.isPublished });
      setServices((prev) =>
        prev.map((item) => (item._id === s._id ? { ...item, isPublished: !item.isPublished } : item))
      );
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold mb-1.5">
            <Layers className="w-3.5 h-3.5 text-cyan-400" /> OFFERINGS &bull; CAPABILITIES
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 font-sans">
            Company Services Directory<span className="text-[#D4972C]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 font-sans">
            Configure descriptions, capabilities, technical benefits, and public visibility.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((svc) => (
          <div
            key={svc._id}
            className="rounded-3xl p-6 bg-gradient-to-br from-[#121626] via-[#0E1322] to-[#0A0D15] border border-white/10 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  Order #{svc.order}
                </span>
                <button
                  onClick={() => togglePublish(svc)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                    svc.isPublished
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'bg-black/40 text-slate-400 border border-white/10'
                  }`}
                >
                  {svc.isPublished ? '● Published' : '○ Hidden'}
                </button>
              </div>

              <h3 className="text-base font-bold text-white mb-1 font-sans">{svc.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-3 mb-4 leading-relaxed font-sans">{svc.shortDescription}</p>

              <div className="flex flex-wrap gap-1 mb-4">
                {svc.technologies?.slice(0, 4).map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-cyan-300 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-mono">/{svc.slug}</span>
              <button
                onClick={() => openEdit(svc)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Edit2 className="w-3 h-3" /> Edit Specs
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
          <div className="bg-[#0D111D] rounded-2xl max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto shadow-2xl border border-white/10 text-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-4">
              <h3 className="font-heading font-bold text-white text-base">
                Edit Service: {editingService?.title}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-700 mb-1">
                  Service Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-field text-xs"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Short Summary
                </label>
                <textarea
                  rows={2}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="input-field text-xs bg-black/50 border-white/20 text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Full Architectural Description
                </label>
                <textarea
                  rows={4}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="input-field text-xs bg-black/50 border-white/20 text-white"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Key Benefits (One per line)
                </label>
                <textarea
                  rows={3}
                  value={formData.benefits}
                  onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                  className="input-field text-xs font-mono bg-black/50 border-white/20 text-white"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-slate-300 mb-1">
                  Associated Technologies (Comma separated)
                </label>
                <input
                  type="text"
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  className="input-field text-xs bg-black/50 border-white/20 text-white"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary text-xs">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
