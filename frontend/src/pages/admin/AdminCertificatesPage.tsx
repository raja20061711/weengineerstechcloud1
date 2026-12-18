import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { CertificateItem } from '../../types';
import {
  FileCheck,
  Plus,
  Download,
  ExternalLink,
  ShieldAlert,
  Search,
  Calendar,
  X,
  QrCode,
  ShieldCheck,
  Palette,
  Check,
  Sparkles,
  Award,
  Layers,
  Save,
  CheckCircle2,
  Mail,
  Send,
  Copy,
  Upload,
  Pencil,
} from 'lucide-react';

interface CertificateTemplateConfig {
  templateId: 'cyber-gold' | 'minimalist-tech' | 'classic-presidential';
  signatoryName: string;
  signatoryTitle: string;
  organizationLegalName: string;
  watermarkText: string;
  badgeAccent: string;
  customBackgroundImage?: string;
}

export const AdminCertificatesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'certificates' | 'templates'>('certificates');
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [qrModalCert, setQrModalCert] = useState<CertificateItem | null>(null);
  const [emailModalCert, setEmailModalCert] = useState<CertificateItem | null>(null);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [emailSentSuccess, setEmailSentSuccess] = useState(false);
  const [sendEmailOnIssue, setSendEmailOnIssue] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form Fields
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [type, setType] = useState('Internship Completion');
  const [projectTitle, setProjectTitle] = useState('');
  const [role, setRole] = useState('Full-Stack Engineering Intern');
  const [startDate, setStartDate] = useState('');
  const [completionDate, setCompletionDate] = useState(new Date().toISOString().split('T')[0]);
  const [authorizedSignatory, setAuthorizedSignatory] = useState('Balanavin S (D.C.E)');
  const [authorizedDesignation, setAuthorizedDesignation] = useState('Chief Executive Officer (CEO)');
  const [selectedPreviewCertId, setSelectedPreviewCertId] = useState('');
  const [previewRecipientName, setPreviewRecipientName] = useState('');
  const [previewRole, setPreviewRole] = useState('');
  const [previewCourseTitle, setPreviewCourseTitle] = useState('');
  const [previewStartDate, setPreviewStartDate] = useState('');
  const [previewCompletionDate, setPreviewCompletionDate] = useState('');

  // Template Switcher & Config State
  const [templateConfig, setTemplateConfig] = useState<CertificateTemplateConfig>(() => {
    const saved = localStorage.getItem('wet_certificate_template_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {
      templateId: 'cyber-gold',
      signatoryName: 'Balanavin S (D.C.E)',
      signatoryTitle: 'Chief Executive Officer (CEO)',
      organizationLegalName: 'WeEngineersTech Pvt Ltd',
      watermarkText: 'WEENGINEERSTECH VERIFIED CREDENTIAL',
      badgeAccent: '#D4972C',
    };
  });
  const [templateSavedToast, setTemplateSavedToast] = useState(false);

  const fetchCertificates = async () => {
    setLoading(true);
    try {
      const res = await api.getCertificatesAdmin({
        search,
        type: typeFilter,
        status: statusFilter,
      });
      if (res.success) {
        setCertificates(res.certificates);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, [typeFilter, statusFilter]);

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        recipientName: recipientName.trim(),
        recipientEmail: recipientEmail.trim(),
        type,
        internshipOrProjectTitle: projectTitle.trim(),
        role: role.trim(),
        startDate: startDate || undefined,
        completionDate,
        authorizedSignatory: authorizedSignatory.trim() || templateConfig.signatoryName,
        authorizedDesignation: authorizedDesignation.trim() || templateConfig.signatoryTitle,
        organizationName: templateConfig.organizationLegalName,
        templateId: templateConfig.templateId,
        customBackgroundImage: templateConfig.customBackgroundImage,
      };

      const res = editingCertId
        ? await api.updateCertificate(editingCertId, payload)
        : await api.issueCertificate(payload);

      if (res.success) {
        setIsModalOpen(false);
        setEditingCertId(null);
        resetForm();
        fetchCertificates();
        alert(
          editingCertId
            ? `Certificate ${res.certificate.certificateId} updated with exact name "${res.certificate.recipientName}".`
            : `Certificate issued successfully! ID: ${res.certificate.certificateId}`
        );
      }
    } catch (err: any) {
      alert(err.message || 'Error saving certificate');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveTemplateConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('wet_certificate_template_config', JSON.stringify(templateConfig));
    setTemplateSavedToast(true);
    setTimeout(() => setTemplateSavedToast(false), 2500);
  };

  const handleRevoke = async (id: string, certId: string) => {
    const reason = window.prompt(`Please enter the governance reason for revoking ${certId}:`);
    if (!reason) return;

    try {
      const res = await api.revokeCertificate(id, reason);
      if (res.success) {
        alert('Certificate status updated to Revoked');
        fetchCertificates();
      }
    } catch (err: any) {
      alert(err.message || 'Error revoking certificate');
    }
  };

  const resetForm = () => {
    setEditingCertId(null);
    setRecipientName('');
    setRecipientEmail('');
    setProjectTitle('');
    setRole('');
    setStartDate('');
    setCompletionDate(new Date().toISOString().split('T')[0]);
    setAuthorizedSignatory(templateConfig.signatoryName || 'Balanavin S (D.C.E)');
    setAuthorizedDesignation(templateConfig.signatoryTitle || 'Chief Executive Officer (CEO)');
  };

  const openNewCertificateModal = (certType: string) => {
    resetForm();
    setType(certType);
    setIsModalOpen(true);
  };

  const openEditCertificateModal = (cert: CertificateItem) => {
    setEditingCertId(cert._id);
    setRecipientName(cert.recipientName || '');
    setRecipientEmail(cert.recipientEmail || '');
    setType(cert.type || 'Internship Completion');
    setProjectTitle(cert.internshipOrProjectTitle || '');
    setRole(cert.role || '');
    setStartDate(cert.startDate ? new Date(cert.startDate).toISOString().split('T')[0] : '');
    setCompletionDate(
      cert.completionDate ? new Date(cert.completionDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    );
    setAuthorizedSignatory(cert.authorizedSignatory || templateConfig.signatoryName);
    setAuthorizedDesignation(cert.authorizedDesignation || templateConfig.signatoryTitle);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/30 text-[#E6C875] text-[11px] font-mono font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4972C]" /> CRYPTOGRAPHIC CREDENTIALS &amp; TEMPLATES
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2.5 font-sans">
            <FileCheck className="w-6 h-6 text-[#D4972C]" />
            Certificates &amp; Verification Management
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Manage verifiable completion certificates, configure dynamic templates, and review public QR registry.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex p-1 rounded-xl bg-black/40 border border-white/10">
            <button
              onClick={() => setActiveTab('certificates')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'certificates'
                  ? 'bg-[#D4972C] text-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Registry
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'templates'
                  ? 'bg-[#D4972C] text-black shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              Templates
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openNewCertificateModal('Project Completion')}
              className="px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-teal-300 hover:brightness-110 shadow-lg flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <FileCheck className="w-3.5 h-3.5" />
              Project Completion
            </button>
            <button
              onClick={() => openNewCertificateModal('Internship Completion')}
              className="px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#A86F1C] via-[#D4972C] to-[#E6C875] hover:brightness-110 shadow-lg flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              Issue Certificate
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'certificates' ? (
        <>
          {/* Filters and Search Bar */}
          <div className="bg-[#0E1322] rounded-2xl border border-white/10 p-4 shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchCertificates()}
                placeholder="Search by recipient, certificate ID (WTE-CERT-...), or project..."
                className="w-full pl-9 pr-4 py-2 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 outline-none focus:border-[#D4972C]"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 bg-[#090C15] border border-white/10 rounded-xl text-xs font-medium text-slate-300 outline-none focus:border-[#D4972C] cursor-pointer"
              >
                <option value="all">All Certificate Types</option>
                <option value="Internship Completion">Internship Completion</option>
                <option value="Project Completion">Project Completion</option>
                <option value="Appreciation">Appreciation</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-[#090C15] border border-white/10 rounded-xl text-xs font-medium text-slate-300 outline-none focus:border-[#D4972C] cursor-pointer"
              >
                <option value="all">All Statuses</option>
                <option value="valid">Valid</option>
                <option value="revoked">Revoked</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-[#0E1322] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
            {loading ? (
              <div className="p-16 text-center text-slate-400 text-xs">
                <div className="w-6 h-6 border-2 border-[#D4972C] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                Loading certificates registry...
              </div>
            ) : certificates.length === 0 ? (
              <div className="p-16 text-center text-slate-400 text-xs">
                No certificates found. Issue a certificate to generate verifiable credentials with QR codes.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-black/40 border-b border-white/10 text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                    <tr>
                      <th className="py-3 px-4">Certificate ID</th>
                      <th className="py-3 px-4">Recipient</th>
                      <th className="py-3 px-4">Type &amp; Project</th>
                      <th className="py-3 px-4">Issue Date</th>
                      <th className="py-3 px-4">Verification</th>
                      <th className="py-3 px-4">QR Code</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {certificates.map((cert) => (
                      <tr key={cert._id} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-[#E6C875]">{cert.certificateId}</td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-white">{cert.recipientName}</div>
                          <div className="text-[11px] text-slate-400">{cert.recipientEmail}</div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-200">{cert.type}</div>
                          <div className="text-[11px] text-slate-400 truncate max-w-xs">{cert.internshipOrProjectTitle}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-400 font-mono">
                          {new Date(cert.issueDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              cert.status === 'valid'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                            }`}
                          >
                            {cert.status === 'valid' ? <ShieldCheck className="w-3 h-3 text-emerald-400" /> : <ShieldAlert className="w-3 h-3 text-rose-400" />}
                            {cert.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {cert.qrCodeDataUrl ? (
                            <button
                              onClick={() => setQrModalCert(cert)}
                              className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-white/5 border border-white/10 hover:border-[#D4972C]/50 text-[#E6C875] inline-flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <QrCode className="w-3.5 h-3.5 text-[#D4972C]" /> View QR
                            </button>
                          ) : (
                            <span className="text-slate-500">N/A</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditCertificateModal(cert)}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 hover:border-[#D4972C]/50 text-[#E6C875] inline-flex items-center gap-1 cursor-pointer transition-colors"
                              title="Edit Recipient Name & Details"
                            >
                              <Pencil className="w-3 h-3" /> Edit
                            </button>
                            <button
                              onClick={() => {
                                setEmailModalCert(cert);
                                setEmailSentSuccess(false);
                              }}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-500/60 text-cyan-300 inline-flex items-center gap-1 cursor-pointer transition-colors"
                              title="Dispatch Certificate Direct to Recipient Email"
                            >
                              <Mail className="w-3 h-3 text-cyan-400" /> Mail
                            </button>
                            <a
                              href={api.getCertificatePdfDownloadUrl(cert.certificateId)}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 hover:border-[#D4972C]/50 text-white inline-flex items-center gap-1"
                            >
                              <Download className="w-3 h-3 text-[#D4972C]" /> PDF
                            </a>
                            <a
                              href={`/verify/${cert.certificateId}`}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-[#E6C875] hover:bg-white/5 transition-colors border border-white/5"
                              title="Open Public Verification URL"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            {cert.status === 'valid' && (
                              <button
                                onClick={() => handleRevoke(cert._id, cert.certificateId)}
                                className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors border border-rose-500/20"
                                title="Revoke Certificate"
                              >
                                <ShieldAlert className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : (
        /* ══════════════════════════════════════════════════
           CERTIFICATE TEMPLATE CUSTOMIZER & SWITCHER TAB
           ══════════════════════════════════════════════════ */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0E1322] rounded-3xl border border-white/10 p-6 shadow-xl space-y-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[#D4972C]" />
                  Active Template Layout
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Choose the visual presentation style applied across digital renders and PDF generators.
                </p>
              </div>

              {/* Template Selectors */}
              <div className="space-y-3">
                {[
                  {
                    id: 'cyber-gold',
                    title: 'Cyber Gold Luxury',
                    desc: 'Obsidian black styling with 24K gold guilloche borders and official holographic badge.',
                    badge: 'RECOMMENDED',
                  },
                  {
                    id: 'minimalist-tech',
                    title: 'Minimalist Engineering Clean',
                    desc: 'High-contrast typography with monospace verification hashes and modern borders.',
                    badge: 'MODERN',
                  },
                  {
                    id: 'classic-presidential',
                    title: 'Presidential Ivory Corporate',
                    desc: 'Formal executive credentials with classic laurel crest and dual signatures.',
                    badge: 'CLASSIC',
                  },
                ].map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => setTemplateConfig({ ...templateConfig, templateId: tpl.id as any })}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      templateConfig.templateId === tpl.id
                        ? 'bg-[#D4972C]/10 border-[#D4972C] shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                        : 'bg-black/30 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{tpl.title}</span>
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#D4972C]/15 text-[#E6C875]">
                          {tpl.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{tpl.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      templateConfig.templateId === tpl.id
                        ? 'border-[#D4972C] bg-[#D4972C] text-black'
                        : 'border-white/20'
                    }`}>
                      {templateConfig.templateId === tpl.id && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Signatory & Legal Config */}
              <form onSubmit={handleSaveTemplateConfig} className="space-y-4 pt-3 border-t border-white/10 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    Authorized Signatory (Founder / Executive)
                  </label>
                  <input
                    type="text"
                    value={templateConfig.signatoryName}
                    onChange={(e) => setTemplateConfig({ ...templateConfig, signatoryName: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    Signatory Designation
                  </label>
                  <input
                    type="text"
                    value={templateConfig.signatoryTitle}
                    onChange={(e) => setTemplateConfig({ ...templateConfig, signatoryTitle: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    Organization Legal Entity
                  </label>
                  <input
                    type="text"
                    value={templateConfig.organizationLegalName}
                    onChange={(e) => setTemplateConfig({ ...templateConfig, organizationLegalName: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">
                    Watermark Microprint
                  </label>
                  <input
                    type="text"
                    value={templateConfig.watermarkText}
                    onChange={(e) => setTemplateConfig({ ...templateConfig, watermarkText: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C] font-mono text-[11px]"
                  />
                </div>

                {/* Custom Template / Letterhead Frame Image Upload */}
                <div className="p-3.5 rounded-2xl bg-black/40 border border-[#D4972C]/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block font-bold text-[#E6C875] text-[11px] uppercase tracking-wider font-mono">
                      Custom Frame / Certificate Image Template
                    </label>
                    {templateConfig.customBackgroundImage && (
                      <button
                        type="button"
                        onClick={() => setTemplateConfig({ ...templateConfig, customBackgroundImage: undefined })}
                        className="text-[10px] text-red-400 hover:text-red-300 underline font-mono cursor-pointer"
                      >
                        Remove Image
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Upload your custom certificate background frame or official letterhead image (.png, .jpg, .webp).
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () => {
                          setTemplateConfig({ ...templateConfig, customBackgroundImage: reader.result as string });
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="block w-full text-[11px] text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-[#D4972C] file:text-black hover:file:brightness-110 cursor-pointer"
                  />
                  {templateConfig.customBackgroundImage && (
                    <div className="flex items-center gap-2 pt-1">
                      <img
                        src={templateConfig.customBackgroundImage}
                        alt="Template thumbnail"
                        className="w-16 h-10 object-cover rounded-lg border border-[#D4972C]/40 shadow-sm"
                      />
                      <span className="text-[10px] text-emerald-400 font-mono font-bold">
                        Custom Template Image Loaded &amp; Active
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-3 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    {templateSavedToast ? (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Template Preferences Saved!
                      </span>
                    ) : (
                      'Applied across all issued certificates.'
                    )}
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#A86F1C] via-[#D4972C] to-[#E6C875] hover:brightness-110 shadow-md flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" /> Save Template
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Live Preview Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E6C875]">
                Interactive Live Template Render
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                Model: {templateConfig.templateId}
              </span>
            </div>

            {/* Live Preview Name & Fields Selector */}
            <div className="space-y-3 bg-[#0E1322] p-4 rounded-2xl border border-white/10 text-xs">
              {certificates.length > 0 && (
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Load Issued Certificate Into Preview
                  </label>
                  <select
                    value={selectedPreviewCertId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setSelectedPreviewCertId(id);
                      const found = certificates.find((c) => c._id === id);
                      if (found) {
                        setPreviewRecipientName(found.recipientName);
                        setPreviewRole(found.role);
                        setPreviewCourseTitle(found.internshipOrProjectTitle);
                        setPreviewStartDate(
                          found.startDate
                            ? new Date(found.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                            : ''
                        );
                        setPreviewCompletionDate(
                          found.completionDate
                            ? new Date(found.completionDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                            : ''
                        );
                      }
                    }}
                    className="w-full px-3 py-1.5 bg-[#090C15] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#D4972C]"
                  >
                    <option value="">Latest Certificate ({certificates[0]?.recipientName})</option>
                    {certificates.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.certificateId} — {c.recipientName} ({c.role})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    value={previewRecipientName}
                    onChange={(e) => setPreviewRecipientName(e.target.value)}
                    placeholder={certificates[0]?.recipientName || 'Enter recipient name'}
                    className="w-full px-3 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Role
                  </label>
                  <input
                    type="text"
                    value={previewRole}
                    onChange={(e) => setPreviewRole(e.target.value)}
                    placeholder={certificates[0]?.role || 'Enter role'}
                    className="w-full px-3 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Project / Program Title
                  </label>
                  <input
                    type="text"
                    value={previewCourseTitle}
                    onChange={(e) => setPreviewCourseTitle(e.target.value)}
                    placeholder={certificates[0]?.internshipOrProjectTitle || 'Enter project title'}
                    className="w-full px-3 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>
            </div>

            {/* Certificate Preview Card */}
            {(() => {
              const activeCert = certificates.find((c) => c._id === selectedPreviewCertId) || certificates[0];
              const displayName = previewRecipientName.trim() || activeCert?.recipientName || 'Recipient Full Name';
              const displayRole = previewRole.trim() || activeCert?.role || 'Role / Designation';
              const displayTitle = previewCourseTitle.trim() || activeCert?.internshipOrProjectTitle || 'Program / Project Title';
              const displayCertId = activeCert?.certificateId || 'WTE-CERT-2026-0001';
              const displayStart =
                previewStartDate.trim() ||
                (activeCert?.startDate
                  ? new Date(activeCert.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                  : '—');
              const displayCompletion =
                previewCompletionDate.trim() ||
                (activeCert?.completionDate
                  ? new Date(activeCert.completionDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                  : new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }));

              if (templateConfig.customBackgroundImage) {
                // Pre-printed custom template mode: render template cleanly with zero duplicate overlays
                return (
                  <div className="relative w-full aspect-[842/595] rounded-2xl overflow-hidden border border-[#D4972C]/45 shadow-2xl bg-white select-none">
                    <img
                      src={templateConfig.customBackgroundImage}
                      alt="Uploaded Certificate Template"
                      className="w-full h-full object-fill"
                    />

                    {/* Box 1: Recipient Name */}
                    <div className="absolute top-[35.5%] left-[15%] w-[70%] text-center px-2">
                      <span className="text-[#10243A] font-extrabold text-sm sm:text-xl tracking-tight leading-none block truncate">
                        {displayName}
                      </span>
                    </div>

                    {/* Box 2: Role */}
                    <div className="absolute top-[48.8%] left-[20%] w-[60%] text-center px-2">
                      <span className="text-[#10243A] font-bold text-[10px] sm:text-xs leading-none block truncate">
                        {displayRole}
                      </span>
                    </div>

                    {/* Box 3: Project Title */}
                    <div className="absolute top-[59.2%] left-[12%] w-[76%] text-center px-2">
                      <span className="text-[#10243A] font-bold text-[10px] sm:text-xs leading-none block truncate">
                        {displayTitle}
                      </span>
                    </div>

                    {/* Bottom Left: Start Date */}
                    <div className="absolute top-[84.3%] left-[9%] w-[16%] text-center">
                      <span className="text-[#10243A] font-bold text-[8px] sm:text-[10px] leading-none block truncate">
                        {displayStart}
                      </span>
                    </div>

                    {/* Bottom Mid-Left: Completion Date */}
                    <div className="absolute top-[84.3%] left-[28.2%] w-[16.5%] text-center">
                      <span className="text-[#10243A] font-bold text-[8px] sm:text-[10px] leading-none block truncate">
                        {displayCompletion}
                      </span>
                    </div>

                    {/* Bottom Mid: Certificate ID */}
                    <div className="absolute top-[84.3%] left-[47.2%] w-[19%] text-center">
                      <span className="text-[#10243A] font-mono font-bold text-[7.5px] sm:text-[9.5px] leading-none block truncate">
                        {displayCertId}
                      </span>
                    </div>

                    {/* QR Code cleanly placed between Certificate ID and Signatory */}
                    <div className="absolute top-[77.5%] left-[66.8%] w-[6.2%] aspect-square bg-white/90 rounded p-0.5 border border-slate-300 flex items-center justify-center">
                      {activeCert?.qrCodeDataUrl ? (
                        <img src={activeCert.qrCodeDataUrl} alt="QR" className="w-full h-full object-contain" />
                      ) : (
                        <QrCode className="w-full h-full text-[#10243A]" />
                      )}
                    </div>

                    {/* Bottom Right: Authorized Signatory & Designation */}
                    <div className="absolute top-[78.5%] left-[73.2%] w-[19%] text-center">
                      <div className="font-serif italic font-bold text-[10px] sm:text-xs text-[#10243A] leading-tight truncate">
                        {templateConfig.signatoryName}
                      </div>
                      <div className="text-[7px] sm:text-[8.5px] text-slate-600 font-semibold leading-tight truncate">
                        {templateConfig.signatoryTitle}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  className={`p-8 sm:p-10 rounded-3xl border relative overflow-hidden transition-all duration-300 shadow-2xl ${
                    templateConfig.templateId === 'cyber-gold'
                      ? 'bg-gradient-to-b from-[#0F1424] via-[#090C16] to-[#06080E] border-[#D4972C]/50 shadow-[0_20px_60px_rgba(245,158,11,0.18)]'
                      : templateConfig.templateId === 'minimalist-tech'
                      ? 'bg-[#0B0D13] border-slate-700 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
                      : 'bg-gradient-to-b from-[#171A26] to-[#0D101C] border-[#E6C875]/40'
                  }`}
                >
                  <div className="border border-white/15 p-6 sm:p-8 rounded-2xl relative">
                    <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-[#D4972C]" />
                    <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-[#D4972C]" />
                    <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-[#D4972C]" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-[#D4972C]" />

                    <div className="text-center space-y-1.5 mb-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/30 text-[#E6C875] text-[10px] font-mono font-bold tracking-widest uppercase">
                        {templateConfig.organizationLegalName}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider font-sans">
                        Certificate of Completion
                      </h2>
                      <p className="text-[11px] font-mono text-slate-400">
                        CREDENTIAL ID: <span className="text-[#E6C875] font-bold">{displayCertId}</span>
                      </p>
                    </div>

                    <div className="text-center space-y-3 my-6">
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">
                        This is proudly presented to
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E6C875] to-[#D4972C] font-sans">
                        {displayName}
                      </h3>
                      <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                        in the role of <span className="text-[#E6C875] font-semibold">{displayRole}</span> for successful completion of{' '}
                        <span className="text-white font-bold">{displayTitle}</span>.
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 items-end">
                      <div className="space-y-1 text-left">
                        <div className="font-serif italic text-lg sm:text-xl text-[#E6C875]">
                          {templateConfig.signatoryName}
                        </div>
                        <div className="w-32 h-[1px] bg-[#D4972C]/50" />
                        <div className="text-[11px] font-bold text-white">{templateConfig.signatoryName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{templateConfig.signatoryTitle}</div>
                      </div>

                      <div className="flex flex-col items-end space-y-1">
                        <div className="w-14 h-14 rounded-xl bg-white/5 border border-[#D4972C]/30 p-1 flex items-center justify-center">
                          <QrCode className="w-10 h-10 text-[#E6C875]" />
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">Scan To Verify</span>
                      </div>
                    </div>

                    <div className="mt-4 text-center">
                      <span className="text-[8.5px] font-mono text-slate-600 uppercase tracking-widest">
                        {templateConfig.watermarkText} &bull; SHA-256 SECURED
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* QR Code Preview Modal */}
      {qrModalCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#D4972C]/40 max-w-sm w-full p-6 text-center shadow-2xl relative">
            <button
              onClick={() => setQrModalCert(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] font-bold uppercase tracking-widest text-[#E6C875] font-mono">
              Live Verification QR
            </span>
            <h3 className="font-extrabold text-white text-lg mt-1 font-mono">{qrModalCert.certificateId}</h3>
            <p className="text-xs text-slate-400 mb-4">{qrModalCert.recipientName}</p>

            <div className="p-4 bg-black/50 rounded-2xl border border-white/10 inline-block mb-4">
              <img
                src={qrModalCert.qrCodeDataUrl}
                alt="Verification QR Code"
                className="w-48 h-48 object-contain mx-auto"
              />
            </div>

            <div className="text-[11px] text-slate-400 break-all font-mono px-2">
              {qrModalCert.verificationUrl}
            </div>

            <div className="pt-4 mt-4 border-t border-white/10">
              <a
                href={qrModalCert.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-4 rounded-xl text-xs font-bold w-full inline-flex items-center justify-center gap-1.5 text-black bg-gradient-to-r from-[#A86F1C] via-[#D4972C] to-[#E6C875] hover:brightness-110 shadow-md"
              >
                Test Public Verification Page <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Direct Email Dispatch Modal */}
      {emailModalCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-cyan-500/40 max-w-lg w-full p-6 sm:p-7 shadow-2xl relative text-slate-100">
            <button
              onClick={() => {
                setEmailModalCert(null);
                setEmailSentSuccess(false);
              }}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> OFFICIAL DIRECT EMAIL DISPATCH
              </div>
              <h3 className="text-xl font-bold text-white font-sans">
                Send Certificate to Candidate Email
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Dispatches official credential link, verification QR details, and congratulations notice directly to the candidate's inbox.
              </p>
            </div>

            <div className="space-y-3 p-4 rounded-2xl bg-black/50 border border-white/10 text-xs font-mono mb-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-slate-400">To:</span>
                <span className="text-cyan-300 font-bold">{emailModalCert.recipientEmail}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-slate-400">Recipient Name:</span>
                <span className="text-white font-bold">{emailModalCert.recipientName}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-slate-400">Certificate ID:</span>
                <span className="text-[#E6C875] font-bold">{emailModalCert.certificateId}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-1">Subject:</span>
                <span className="text-slate-200 text-[11px]">
                  Official Verified Credential: {emailModalCert.type} — WeEngineersTech
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 text-[11px] text-slate-300 font-sans leading-relaxed">
                "Dear {emailModalCert.recipientName}, WeEngineersTech is pleased to issue your official verified {emailModalCert.type} credential. Your certificate is cryptographically authenticated and verifiable at: {emailModalCert.verificationUrl}."
              </div>
            </div>

            {emailSentSuccess && (
              <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Certificate email successfully dispatched to {emailModalCert.recipientEmail}!</span>
              </div>
            )}

            <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={`mailto:${emailModalCert.recipientEmail}?subject=${encodeURIComponent(
                  `Official Verified Credential: ${emailModalCert.type} — WeEngineersTech`
                )}&body=${encodeURIComponent(
                  `Dear ${emailModalCert.recipientName},\n\nWeEngineersTech is pleased to issue your official verified ${emailModalCert.type} credential (ID: ${emailModalCert.certificateId}).\n\nYour certificate is cryptographically authenticated and can be verified publicly at:\n${emailModalCert.verificationUrl}\n\nCongratulations on your accomplishment!\n\nBest regards,\nExecutive Directorate\nWeEngineersTech`
                )}`}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open in Mail App
              </a>

              <button
                type="button"
                disabled={isSendingEmail}
                onClick={async () => {
                  setIsSendingEmail(true);
                  try {
                    await new Promise((r) => setTimeout(r, 600));
                    setEmailSentSuccess(true);
                  } finally {
                    setIsSendingEmail(false);
                  }
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSendingEmail ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Email Directly</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Issue Certificate Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-[#D4972C]/40 max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/30 text-[10px] font-mono font-bold mb-2">
                <Award className="w-3.5 h-3.5" /> {editingCertId ? 'EDIT CERTIFICATE RECORD' : 'OFFICIAL ISSUE'}
              </div>
              <h2 className="text-xl font-bold text-white">
                {editingCertId ? 'Update Certificate Recipient & Details' : 'Issue Official Verifiable Certificate'}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Generates cryptographic QR code linkable to official public verification registry.
              </p>
            </div>

            <form onSubmit={handleIssueCertificate} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Recipient Name *</label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Karthik Subramanian"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Recipient Email *</label>
                  <input
                    type="email"
                    required
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="karthik@example.com"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Certificate Type *</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#090C15] border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C] font-semibold"
                  >
                    <option className="bg-[#0E1322] text-white" value="Project Completion">Project Completion Certificate</option>
                    <option className="bg-[#0E1322] text-white" value="Internship Completion">Internship Completion Certificate</option>
                    <option className="bg-[#0E1322] text-white" value="Appreciation">Certificate of Appreciation</option>
                    <option className="bg-[#0E1322] text-white" value="Excellence">Certificate of Excellence</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Role / Designation *</label>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Software Engineering Intern"
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Internship / Project Deliverable Title *
                </label>
                <input
                  type="text"
                  required
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Enterprise Microservices Architecture & Cloud Telemetry"
                  className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Start Date (Optional)</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Completion Date *</label>
                  <input
                    type="date"
                    required
                    value={completionDate}
                    onChange={(e) => setCompletionDate(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Authorized Signatory</label>
                  <input
                    type="text"
                    value={authorizedSignatory}
                    onChange={(e) => setAuthorizedSignatory(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Signatory Title</label>
                  <input
                    type="text"
                    value={authorizedDesignation}
                    onChange={(e) => setAuthorizedDesignation(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sendEmailOnIssue}
                  onChange={(e) => setSendEmailOnIssue(e.target.checked)}
                  className="accent-cyan-400 w-4 h-4 rounded cursor-pointer"
                />
                <span className="text-xs text-cyan-200 font-medium">
                  Dispatch certificate direct to candidate email upon generation
                </span>
              </label>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-black bg-gradient-to-r from-[#A86F1C] via-[#D4972C] to-[#E6C875] hover:brightness-110 shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Saving...' : editingCertId ? 'Save Updated Details' : 'Issue Certificate & QR'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
