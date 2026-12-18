import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ClientItem } from '../../types';
import {
  PublicClientItem,
  getActiveClientsList,
  savePublicClientsList,
  resetPublicClientsList,
} from '../../services/clientService';
import {
  Building,
  Plus,
  Search,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  X,
  CreditCard,
  UserCheck,
  Edit2,
  Trash2,
  RotateCcw,
  Sparkles,
  Check,
  Globe,
  Upload,
  Image,
} from 'lucide-react';

export const AdminClientsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'showcase' | 'crm'>('showcase');

  // ── Public Clients Showcase State ──
  const [publicClients, setPublicClients] = useState<PublicClientItem[]>([]);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<PublicClientItem | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientCategory, setClientCategory] = useState('');
  const [clientLogoUrl, setClientLogoUrl] = useState('');
  const [clientWebsiteUrl, setClientWebsiteUrl] = useState('');

  // ── CRM Enterprise Clients State ──
  const [crmClients, setCrmClients] = useState<ClientItem[]>([]);
  const [crmLoading, setCrmLoading] = useState(false);
  const [crmSearch, setCrmSearch] = useState('');
  const [crmStatusFilter, setCrmStatusFilter] = useState('all');

  // CRM Modal State
  const [isCrmModalOpen, setIsCrmModalOpen] = useState(false);
  const [crmOrgName, setCrmOrgName] = useState('');
  const [crmContact, setCrmContact] = useState('');
  const [crmEmail, setCrmEmail] = useState('');
  const [crmPhone, setCrmPhone] = useState('');
  const [crmIndustry, setCrmIndustry] = useState('Technology & Cloud');
  const [crmCity, setCrmCity] = useState('');
  const [crmCountry, setCrmCountry] = useState('India');
  const [crmSubmitting, setCrmSubmitting] = useState(false);

  // Load public clients on mount
  useEffect(() => {
    setPublicClients(getActiveClientsList());
  }, []);

  // Fetch CRM Clients
  const fetchCrmClients = async () => {
    setCrmLoading(true);
    try {
      const res = await api.getClients({ search: crmSearch, status: crmStatusFilter });
      if (res.success) setCrmClients(res.clients);
    } catch (err) {
      console.warn('CRM Clients fetch non-fatal:', err);
    } finally {
      setCrmLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'crm') {
      fetchCrmClients();
    }
  }, [activeTab, crmStatusFilter]);

  // ── Public Clients Handlers ──
  const handleOpenAddClient = () => {
    setEditingClient(null);
    setClientName('');
    setClientCategory('');
    setClientLogoUrl('');
    setClientWebsiteUrl('');
    setIsClientModalOpen(true);
  };

  const handleOpenEditClient = (client: PublicClientItem) => {
    setEditingClient(client);
    setClientName(client.name);
    setClientCategory(client.category);
    setClientLogoUrl(client.logoUrl || '');
    setClientWebsiteUrl(client.websiteUrl || '');
    setIsClientModalOpen(true);
  };

  const handleSavePublicClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientCategory.trim()) {
      alert('Please provide Client Name and Category.');
      return;
    }

    let updated: PublicClientItem[];
    if (editingClient) {
      updated = publicClients.map((c) =>
        c.id === editingClient.id
          ? {
              ...c,
              name: clientName.trim(),
              category: clientCategory.trim(),
              logoUrl: clientLogoUrl.trim() || undefined,
              websiteUrl: clientWebsiteUrl.trim() || undefined,
            }
          : c
      );
    } else {
      const newClient: PublicClientItem = {
        id: `client-${Date.now()}`,
        name: clientName.trim(),
        category: clientCategory.trim(),
        logoUrl: clientLogoUrl.trim() || undefined,
        websiteUrl: clientWebsiteUrl.trim() || undefined,
        order: publicClients.length + 1,
      };
      updated = [...publicClients, newClient];
    }

    setPublicClients(updated);
    savePublicClientsList(updated);
    setIsClientModalOpen(false);
  };

  const handleDeletePublicClient = (id: string, name: string) => {
    if (!window.confirm(`Delete "${name}" from homepage clients showcase?`)) return;
    const updated = publicClients.filter((c) => c.id !== id);
    setPublicClients(updated);
    savePublicClientsList(updated);
  };

  const handleResetDefaults = () => {
    if (!window.confirm('Reset Homepage Clients to default verified partners?')) return;
    const defaults = resetPublicClientsList();
    setPublicClients(defaults);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setClientLogoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // ── CRM Client Handler ──
  const handleCreateCrmClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setCrmSubmitting(true);
    try {
      const res = await api.createClient({
        organizationName: crmOrgName,
        contactPerson: crmContact,
        email: crmEmail,
        phone: crmPhone,
        industry: crmIndustry,
        billingAddress: { city: crmCity, country: crmCountry },
      });
      if (res.success) {
        setIsCrmModalOpen(false);
        setCrmOrgName('');
        setCrmContact('');
        setCrmEmail('');
        setCrmPhone('');
        fetchCrmClients();
      }
    } catch (err: any) {
      alert(err.message || 'Error registering institutional client');
    } finally {
      setCrmSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 select-none max-w-7xl mx-auto">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <span className="text-[11px] font-bold text-[#E6C875] uppercase tracking-wider font-mono block">
            Partner Ecosystem &bull; Public &amp; Enterprise
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-sans mt-1">
            Clients &amp; Partners Control Center<span className="text-[#D4972C]">.</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Manage public homepage client logos, categories, and enterprise CRM billing accounts.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08]">
          <button
            onClick={() => setActiveTab('showcase')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'showcase'
                ? 'bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] text-[#0A0D14] shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Homepage Showcase ({publicClients.length})
          </button>
          <button
            onClick={() => setActiveTab('crm')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'crm'
                ? 'bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] text-[#0A0D14] shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building className="w-3.5 h-3.5" /> Enterprise CRM Accounts
          </button>
        </div>
      </div>

      {/* ════════════════════════════════════════════
          TAB 1: HOMEPAGE "OUR CLIENTS" SHOWCASE CONTROLS
      ════════════════════════════════════════════ */}
      {activeTab === 'showcase' && (
        <div className="space-y-6">
          {/* Action Bar */}
          <div className="p-4 rounded-2xl bg-[#0E1322]/90 backdrop-blur-md border border-[#D4972C]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#E6C875] font-mono">
                  Live Homepage "Our Clients" Controls
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Live Auto-Sync Active
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Any client added, edited, or removed here immediately updates the public homepage section.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResetDefaults}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
                title="Restore default verified partner list"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
              </button>
              <button
                onClick={handleOpenAddClient}
                className="px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" /> Add Client Partner
              </button>
            </div>
          </div>

          {/* Public Clients Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {publicClients.map((client, idx) => (
              <div
                key={client.id}
                className="p-5 rounded-2xl bg-gradient-to-br from-[#121626] to-[#0A0D15] border border-white/[0.08] hover:border-[#D4972C]/50 transition-all duration-300 shadow-xl flex flex-col justify-between group hover:shadow-[0_0_20px_rgba(212,151,44,0.12)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    {/* Logo / Symbol Box */}
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/[0.08] flex items-center justify-center p-2 flex-shrink-0 group-hover:border-[#D4972C]/50 transition-colors">
                      {client.logoUrl ? (
                        <img
                          src={client.logoUrl}
                          alt={client.name}
                          className="w-full h-full object-contain rounded-md"
                        />
                      ) : (
                        <Building className="w-6 h-6 text-[#E6C875]" />
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditClient(client)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-[#E6C875] transition-colors cursor-pointer"
                        title="Edit Client"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeletePublicClient(client.id, client.name)}
                        className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                        title="Delete Client"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 block mb-1">
                    SLOT #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-[#E6C875] transition-colors font-sans">
                    {client.name}
                  </h3>
                  <p className="text-xs text-[#D4972C] font-mono mt-0.5">
                    {client.category}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono text-slate-500 truncate max-w-[170px]">
                    {client.websiteUrl || 'No external URL'}
                  </span>
                  {client.websiteUrl && (
                    <a
                      href={client.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#E6C875] hover:underline flex items-center gap-1 font-mono"
                    >
                      Visit <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════
          TAB 2: ENTERPRISE CRM ACCOUNTS
      ════════════════════════════════════════════ */}
      {activeTab === 'crm' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="p-4 rounded-2xl bg-[#0E1322]/90 backdrop-blur-md border border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-xl">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={crmSearch}
                onChange={(e) => setCrmSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchCrmClients()}
                placeholder="Search by company name, client ID (WTE-CLI-...), or contact..."
                className="w-full pl-9 pr-4 py-2 bg-black/50 border border-white/15 rounded-xl text-xs text-white placeholder-slate-400 outline-none focus:border-[#D4972C]"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={crmStatusFilter}
                onChange={(e) => setCrmStatusFilter(e.target.value)}
                className="px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-xs font-medium text-slate-300 outline-none focus:border-[#D4972C] cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active</option>
                <option value="lead">Lead</option>
                <option value="inactive">Inactive</option>
              </select>

              <button
                onClick={() => setIsCrmModalOpen(true)}
                className="px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" /> Register Client
              </button>
            </div>
          </div>

          {/* CRM Table */}
          <div className="rounded-3xl bg-[#0B0F19] border border-white/[0.08] shadow-xl overflow-hidden">
            {crmLoading ? (
              <div className="p-16 text-center text-slate-400 text-xs font-mono">Loading client accounts...</div>
            ) : crmClients.length === 0 ? (
              <div className="p-16 text-center text-slate-400 text-xs font-mono">
                No institutional accounts registered yet. Click "Register Client" to add one.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                    <tr>
                      <th className="py-3 px-4">Client ID</th>
                      <th className="py-3 px-4">Organization Name</th>
                      <th className="py-3 px-4">Primary Contact</th>
                      <th className="py-3 px-4">Industry</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {crmClients.map((c) => (
                      <tr key={c._id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-[#E6C875]">{c.clientId}</td>
                        <td className="py-3 px-4 font-bold text-white">{c.organizationName}</td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-200">{c.contactPerson}</div>
                          <div className="text-[10px] text-slate-400">{c.email}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-400">{c.industry || 'Enterprise'}</td>
                        <td className="py-3 px-4 text-slate-400">
                          {c.billingAddress?.city
                            ? `${c.billingAddress.city}, ${c.billingAddress.country || 'India'}`
                            : c.billingAddress?.country || 'India'}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase">
                            {c.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════
          MODAL: ADD / EDIT PUBLIC CLIENT PARTNER
      ════════════════════════════════════════════ */}
      {isClientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-150">
          <div className="bg-[#0E1322] rounded-3xl border border-[#D4972C]/40 max-w-md w-full p-6 sm:p-7 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsClientModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-white font-sans mb-1">
              {editingClient ? 'Edit Client Partner' : 'Add Client Partner'}
            </h3>
            <p className="text-xs text-slate-400 mb-5 font-sans">
              Configures the logo and title shown in the public homepage "Our Clients" section.
            </p>

            <form onSubmit={handleSavePublicClient} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                  Client / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Ponmayil Jewellery"
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                  Industry / Tagline Category *
                </label>
                <input
                  type="text"
                  required
                  value={clientCategory}
                  onChange={(e) => setClientCategory(e.target.value)}
                  placeholder="e.g. Digital Business Solution, Luxury E-Commerce"
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                />
              </div>

              {/* Logo Upload & URL */}
              <div className="p-3.5 rounded-2xl bg-black/40 border border-[#D4972C]/25 space-y-2">
                <label className="block font-semibold text-[#E6C875] uppercase tracking-wider text-[10px]">
                  Client Logo (Upload Image or URL)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="block w-full text-[11px] text-slate-300 file:mr-3 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-[#D4972C] file:text-[#0A0D14] hover:file:brightness-110 cursor-pointer"
                />
                <div className="text-[10px] text-slate-500 font-mono text-center">-- or enter logo image URL --</div>
                <input
                  type="url"
                  value={clientLogoUrl}
                  onChange={(e) => setClientLogoUrl(e.target.value)}
                  placeholder="https://example.com/logo.png"
                  className="w-full px-3 py-2 bg-black/60 border border-white/15 rounded-xl text-white text-[11px] outline-none focus:border-[#D4972C]"
                />
                {clientLogoUrl && (
                  <div className="flex items-center gap-2 pt-1">
                    <img
                      src={clientLogoUrl}
                      alt="Preview"
                      className="w-10 h-10 object-contain bg-white/5 rounded-lg border border-white/10 p-1"
                    />
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">
                      Logo Image Ready
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                  Client Website URL (Optional)
                </label>
                <input
                  type="url"
                  value={clientWebsiteUrl}
                  onChange={(e) => setClientWebsiteUrl(e.target.value)}
                  placeholder="https://ponmayiljewellery.com"
                  className="w-full px-3.5 py-2.5 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsClientModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md cursor-pointer"
                >
                  {editingClient ? 'Save Changes' : 'Add to Homepage'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════
          MODAL: REGISTER CRM CLIENT
      ════════════════════════════════════════════ */}
      {isCrmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-150">
          <div className="bg-[#0E1322] rounded-3xl border border-white/20 max-w-lg w-full p-6 sm:p-7 shadow-2xl relative text-slate-100">
            <button
              onClick={() => setIsCrmModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-white font-sans mb-1">
              Register Institutional Account
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Creates corporate billing reference and CRM profile.
            </p>

            <form onSubmit={handleCreateCrmClient} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                  Company / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={crmOrgName}
                  onChange={(e) => setCrmOrgName(e.target.value)}
                  placeholder="e.g. Acuity Global Logistics"
                  className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    value={crmContact}
                    onChange={(e) => setCrmContact(e.target.value)}
                    placeholder="e.g. David Vance"
                    className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    Official Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={crmEmail}
                    onChange={(e) => setCrmEmail(e.target.value)}
                    placeholder="billing@acuity.io"
                    className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={crmPhone}
                    onChange={(e) => setCrmPhone(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    Industry
                  </label>
                  <input
                    type="text"
                    value={crmIndustry}
                    onChange={(e) => setCrmIndustry(e.target.value)}
                    placeholder="Logistics & Supply Chain"
                    className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={crmCity}
                    onChange={(e) => setCrmCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 uppercase tracking-wider text-[10px] mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    value={crmCountry}
                    onChange={(e) => setCrmCountry(e.target.value)}
                    placeholder="India"
                    className="w-full px-3.5 py-2 bg-black/50 border border-white/20 rounded-xl text-white outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCrmModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={crmSubmitting}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md cursor-pointer"
                >
                  {crmSubmitting ? 'Registering...' : 'Register Client Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminClientsPage;
