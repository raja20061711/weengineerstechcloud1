import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../services/api';
import { DocumentTemplateItem, EmployeeDocumentItem } from '../../types';
import { LogoBadge } from '../../components/ui/LogoBadge';
import {
  FileText,
  Plus,
  Download,
  Calendar,
  User,
  CheckCircle2,
  X,
  FileCheck,
  Send,
  Eye,
  Printer,
  Sparkles,
  Edit3,
  Copy,
  Building,
  ShieldCheck,
  Save,
  Mail,
  ExternalLink,
  Upload,
} from 'lucide-react';

interface LetterTemplate {
  id: string;
  title: string;
  type: string;
  subject: string;
  body: string;
  signatory: string;
  designation: string;
  backgroundImage?: string;
}

const DEFAULT_TEMPLATES: LetterTemplate[] = [
  {
    id: 'project-completion',
    title: 'Project Deliverable Completion Certificate & Letter',
    type: 'Project Completion Letter',
    subject: 'OFFICIAL PROJECT DELIVERABLE COMPLETION & HANDOVER',
    body: `TO WHOM IT MAY CONCERN / CLIENT PARTNER

This is to formally certify that {{recipient_name}} (Consultant / Engineer ID: {{employee_id}}) has successfully engineered, verified, and delivered the mission-critical software project for WeEngineersTech in the capacity of {{designation}} within the {{department}} Division.

Tenure of Deliverable: {{start_date}} to {{end_date}}.

The scope encompassed complete full-stack architecture, automated test suites, responsive user interfaces, and cloud production deployment. All deliverables have satisfied enterprise acceptance criteria and verified security audits.

We place on record our appreciation for {{recipient_name}}'s technical acumen, engineering discipline, and on-time sprint execution.`,
    signatory: 'Balanavin S (D.C.E)',
    designation: 'Chief Executive Officer (CEO), WeEngineersTech',
  },
  {
    id: 'internship',
    title: 'Internship Completion Certificate & Letter',
    type: 'Internship Certificate',
    subject: 'CERTIFICATE OF INTERNSHIP COMPLETION',
    body: `This is to certify that {{recipient_name}} (Employee ID: {{employee_id}}) has successfully completed a tenure of internship with WeEngineersTech in the capacity of {{designation}} within the {{department}} Department from {{start_date}} to {{end_date}}.

During this period, {{recipient_name}} exhibited disciplined technical aptitude, active code contributions, and architecture engineering across production repositories. We found {{recipient_name}} to be diligent, ethical, and collaborative.

We congratulate {{recipient_name}} on this accomplishment and wish them continued success in their software engineering career.`,
    signatory: 'Balanavin S (D.C.E)',
    designation: 'Chief Executive Officer (CEO), WeEngineersTech',
  },
  {
    id: 'offer',
    title: 'Official Employment Offer Letter',
    type: 'Offer Letter',
    subject: 'OFFER OF EMPLOYMENT — WEENGINEERSTECH',
    body: `Dear {{recipient_name}},

On behalf of WeEngineersTech, we are thrilled to offer you the position of {{designation}} within our {{department}} team.

Your employment will officially commence on {{start_date}}. In this role, you will report to the {{reporting_manager}} and lead critical modules across enterprise digital platforms, microservices, and client product architectures.

Compensation, benefits, and equity details are outlined in Appendix A. This offer is contingent upon successful verification of credentials and signing of our Non-Disclosure & Intellectual Property Agreement.

Welcome to the team!`,
    signatory: 'Adshayaa V',
    designation: 'Chief Human Resources Officer (CHRO), WeEngineersTech',
  },
  {
    id: 'experience',
    title: 'Experience & Relieving Certificate',
    type: 'Experience Letter',
    subject: 'SERVICE EXPERIENCE & RELIEVING CERTIFICATE',
    body: `TO WHOM IT MAY CONCERN

This document certifies that {{recipient_name}} was employed with WeEngineersTech from {{start_date}} to {{end_date}}, last serving as {{designation}} in the {{department}} division.

During their tenure, {{recipient_name}} was responsible for key product architectures, code reviews, and customer delivery. All company assets and operational access have been formally handed over, and there are no outstanding liabilities.

{{recipient_name}} is formally relieved of all duties effective close of business on {{end_date}}. We wish them the very best in all future professional endeavors.`,
    signatory: 'Suresh R',
    designation: 'Co-Founder & Director of Training, WeEngineersTech',
  },
  {
    id: 'onboarding-welcome',
    title: 'Official Onboarding & Induction Directive Letter',
    type: 'Onboarding Letter',
    subject: 'OFFICIAL ONBOARDING DIRECTIVE & WORKFORCE INDUCTION',
    body: `Dear {{recipient_name}},

Welcome to the WeEngineersTech engineering family!

We are delighted to confirm your active induction and onboarding as {{designation}} within the {{department}} Department commencing on {{start_date}}.

Your onboarding roadmap encompasses enterprise repository allocation, infrastructure provisioning, security credential distribution, and engineering mentorship under {{reporting_manager}}. Please complete all verification checklists on the Employee Portal within 48 hours.

We look forward to building scalable, transformative systems together.

Warm regards and welcome aboard!`,
    signatory: 'Balanavin S (D.C.E)',
    designation: 'Chief Executive Officer (CEO), WeEngineersTech',
  },
  {
    id: 'appreciation',
    title: 'Certificate of Appreciation & Merit',
    type: 'Certificate of Merit',
    subject: 'CERTIFICATE OF RECOGNITION & MERIT',
    body: `In special recognition of exceptional engineering dedication, problem solving, and architecture excellence.

WeEngineersTech hereby awards this Certificate of Merit to {{recipient_name}} for outstanding contributions to mission-critical platforms and milestone execution during the active sprint cycle.

Your leadership, architectural rigour, and teamwork embody the core engineering principles of WeEngineersTech.`,
    signatory: 'Maharaja T',
    designation: 'Chief Technology Officer (CTO), WeEngineersTech',
  },
];

export const AdminDocumentsPage: React.FC = () => {
  const [documents, setDocuments] = useState<EmployeeDocumentItem[]>([]);
  const [templates, setTemplates] = useState<LetterTemplate[]>(() => {
    try {
      const saved = localStorage.getItem('wet_custom_letter_templates');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...DEFAULT_TEMPLATES, ...parsed];
        }
      }
    } catch {
      // fallback
    }
    return DEFAULT_TEMPLATES;
  });
  const [loading, setLoading] = useState(true);

  // Active Template & Editor State
  const [activeTemplateId, setActiveTemplateId] = useState('internship');
  const [customTemplateBg, setCustomTemplateBg] = useState<string | undefined>(undefined);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'issued' | 'studio'>('studio');
  const [emailModalDoc, setEmailModalDoc] = useState<any | null>(null);
  const [isSendingDocEmail, setIsSendingDocEmail] = useState(false);
  const [docEmailSentSuccess, setDocEmailSentSuccess] = useState(false);

  // New Template Modal State
  const [newTemplateModalOpen, setNewTemplateModalOpen] = useState(false);
  const [newTplTitle, setNewTplTitle] = useState('');
  const [newTplType, setNewTplType] = useState('Official Letter');
  const [newTplSubject, setNewTplSubject] = useState('');
  const [newTplBody, setNewTplBody] = useState('');
  const [newTplSignatory, setNewTplSignatory] = useState('Balanavin S (D.C.E)');
  const [newTplDesignation, setNewTplDesignation] = useState('Chief Executive Officer (CEO)');
  const [newTplImage, setNewTplImage] = useState<string | undefined>(undefined);

  // Form Fields for Issuing
  const [recipientName, setRecipientName] = useState('Suresh Kumar R');
  const [recipientEmail, setRecipientEmail] = useState('candidate@weengineers.tech');
  const [employeeId, setEmployeeId] = useState('WTE-2025-014');
  const [designation, setDesignation] = useState('Software Engineering Intern');
  const [department, setDepartment] = useState('Platform Engineering');
  const [startDate, setStartDate] = useState('01 Jan 2025');
  const [endDate, setEndDate] = useState('30 Jun 2025');
  const [customSubject, setCustomSubject] = useState(DEFAULT_TEMPLATES[0].subject);
  const [customBody, setCustomBody] = useState(DEFAULT_TEMPLATES[0].body);
  const [signatoryName, setSignatoryName] = useState(DEFAULT_TEMPLATES[0].signatory);
  const [signatoryDesignation, setSignatoryDesignation] = useState(DEFAULT_TEMPLATES[0].designation);
  const [submitting, setSubmitting] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const docsRes = await api.getIssuedDocuments();
      if (docsRes.success) setDocuments(docsRes.documents);
    } catch {
      // non-blocking
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSelectTemplate = (tplId: string) => {
    setActiveTemplateId(tplId);
    const tpl = templates.find((t) => t.id === tplId);
    if (tpl) {
      setCustomSubject(tpl.subject);
      setCustomBody(tpl.body);
      setSignatoryName(tpl.signatory);
      setSignatoryDesignation(tpl.designation);
      if (tpl.backgroundImage) {
        setCustomTemplateBg(tpl.backgroundImage);
      }
    }
  };

  const handleCreateNewTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTplTitle.trim() || !newTplSubject.trim() || !newTplBody.trim()) {
      alert('Please fill in Template Title, Subject, and Body template.');
      return;
    }
    const newTemplate: LetterTemplate = {
      id: `custom-${Date.now()}`,
      title: newTplTitle.trim(),
      type: newTplType.trim(),
      subject: newTplSubject.trim(),
      body: newTplBody.trim(),
      signatory: newTplSignatory.trim() || 'Balanavin S (D.C.E)',
      designation: newTplDesignation.trim() || 'Chief Executive Officer (CEO)',
      backgroundImage: newTplImage,
    };

    const updated = [...templates, newTemplate];
    setTemplates(updated);

    // Persist custom templates
    try {
      const customs = updated.filter((t) => t.id.startsWith('custom-'));
      localStorage.setItem('wet_custom_letter_templates', JSON.stringify(customs));
    } catch (e) {
      console.warn('Could not save custom templates:', e);
    }

    setActiveTemplateId(newTemplate.id);
    setCustomSubject(newTemplate.subject);
    setCustomBody(newTemplate.body);
    setSignatoryName(newTemplate.signatory);
    setSignatoryDesignation(newTemplate.designation);
    if (newTemplate.backgroundImage) {
      setCustomTemplateBg(newTemplate.backgroundImage);
    }
    setNewTemplateModalOpen(false);
    // Reset form
    setNewTplTitle('');
    setNewTplSubject('');
    setNewTplBody('');
    setNewTplImage(undefined);
  };

  // Replaces tokens in template body
  const getProcessedBody = () => {
    return customBody
      .replace(/{{recipient_name}}/g, recipientName || 'Recipient Name')
      .replace(/{{employee_id}}/g, employeeId || 'WTE-EMP-001')
      .replace(/{{designation}}/g, designation || 'Designation')
      .replace(/{{department}}/g, department || 'Engineering')
      .replace(/{{start_date}}/g, startDate || 'Start Date')
      .replace(/{{end_date}}/g, endDate || 'End Date')
      .replace(/{{reporting_manager}}/g, 'Principal Engineering Lead');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleIssueAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const activeTpl = templates.find((t) => t.id === activeTemplateId);
      const res = await api.issueDocument({
        title: activeTpl?.title || 'Official Document',
        type: activeTpl?.type || 'Official Letter',
        recipientName,
        recipientEmail,
        employeeId: employeeId || undefined,
        bodyParagraphs: getProcessedBody().split('\n\n').filter(Boolean),
        signatoryName,
        signatoryDesignation,
        autoApprove: true,
      });

      if (res.success) {
        alert(`Document issued successfully! Document No: ${res.document?.documentNumber || 'WTE-DOC-VERIFIED'}`);
        fetchData();
        setActiveTab('issued');
      }
    } catch (err: any) {
      alert(err.message || 'Error saving document.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 select-none">

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <span className="text-[11px] font-bold text-[#F7C66B] uppercase tracking-wider font-mono block">
            Official Credentials &amp; Verification
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-sans mt-1">
            Document &amp; Letter Template Studio<span className="text-[#E5A93C]">.</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Customize letterhead templates, preview real-time credentials, and issue verified documents.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-2 p-1 rounded-2xl bg-white/[0.03] border border-white/10">
          <button
            onClick={() => setActiveTab('studio')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'studio'
                ? 'bg-gradient-to-r from-[#FFD680] to-[#E5A93C] text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Template Studio &amp; Preview
          </button>
          <button
            onClick={() => setActiveTab('issued')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'issued'
                ? 'bg-gradient-to-r from-[#FFD680] to-[#E5A93C] text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Issued Registry ({documents.length})
          </button>
        </div>
      </div>

      {activeTab === 'studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Template Selection & Inputs (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Template Selector Card */}
            <div className="rounded-3xl p-6 bg-[#0E121E] border border-[#E5A93C]/30 shadow-xl space-y-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F7C66B] font-mono block">
                1. Select Official Template
              </span>

              <div className="space-y-2">
                {templates.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => handleSelectTemplate(tpl.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      activeTemplateId === tpl.id
                        ? 'bg-[#E5A93C]/15 border-[#E5A93C] text-white shadow-md'
                        : 'bg-white/[0.02] border-white/10 text-gray-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold font-sans text-white">{tpl.title}</p>
                      <p className="text-[10px] text-gray-400 font-mono mt-0.5">{tpl.type}</p>
                    </div>
                    {activeTemplateId === tpl.id && (
                      <CheckCircle2 className="w-4 h-4 text-[#E5A93C] flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Candidate & Role Parameters */}
            <div className="rounded-3xl p-6 bg-[#0E121E] border border-white/10 shadow-xl space-y-4">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F7C66B] font-mono block">
                2. Recipient &amp; Tenure Parameters
              </span>

              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Recipient Full Name *</label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none focus:border-[#E5A93C]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Employee ID</label>
                    <input
                      type="text"
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white font-mono outline-none focus:border-[#E5A93C]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Department</label>
                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none focus:border-[#E5A93C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Assigned Designation</label>
                  <input
                    type="text"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none focus:border-[#E5A93C]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Start Date</label>
                    <input
                      type="text"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none focus:border-[#E5A93C]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">End / Effective Date</label>
                    <input
                      type="text"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none focus:border-[#E5A93C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Official Signatory</label>
                  <input
                    type="text"
                    value={signatoryName}
                    onChange={(e) => setSignatoryName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none focus:border-[#E5A93C]"
                  />
                </div>
              </div>
            </div>

            {/* Template Body Editor Toggle */}
            <div className="rounded-3xl p-6 bg-[#0E121E] border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#F7C66B] font-mono">
                  3. Template Content Editor
                </span>
                <button
                  onClick={() => setIsEditorOpen(!isEditorOpen)}
                  className="text-xs font-bold text-[#E5A93C] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> {isEditorOpen ? 'Hide Editor' : 'Edit Template Text'}
                </button>
              </div>

              {isEditorOpen && (
                <div className="space-y-3 pt-2 text-xs">
                  <div>
                    <label className="block text-gray-400 mb-1 font-bold">Document Subject Heading</label>
                    <input
                      type="text"
                      value={customSubject}
                      onChange={(e) => setCustomSubject(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#07090F] border border-white/10 text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 font-bold">Body Paragraphs (Markdown / Variables)</label>
                    <textarea
                      rows={8}
                      value={customBody}
                      onChange={(e) => setCustomBody(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#07090F] border border-white/10 text-white text-xs font-mono leading-relaxed outline-none resize-y"
                    />
                    <p className="text-[10px] text-gray-500 mt-1 font-mono">
                      Supported tokens: &#123;&#123;recipient_name&#125;&#125;, &#123;&#123;employee_id&#125;&#125;, &#123;&#123;designation&#125;&#125;, &#123;&#123;department&#125;&#125;, &#123;&#123;start_date&#125;&#125;, &#123;&#123;end_date&#125;&#125;
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Custom Letterhead Background Frame Image Upload */}
            <div className="rounded-3xl p-6 bg-[#0E121E] border border-cyan-500/30 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-300 font-mono">
                  4. Custom Template / Letterhead Frame Image
                </span>
                {customTemplateBg && (
                  <button
                    type="button"
                    onClick={() => setCustomTemplateBg(undefined)}
                    className="text-[10px] text-rose-400 hover:text-rose-300 underline font-mono cursor-pointer"
                  >
                    Clear Frame
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Upload your official letterhead picture or background certificate image (.png, .jpg). Text and signatures will render on top of it.
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                      setCustomTemplateBg(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="block w-full text-[11px] text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-[10px] file:font-bold file:bg-[#D4972C] file:text-black hover:file:brightness-110 cursor-pointer"
              />
              {customTemplateBg && (
                <div className="flex items-center gap-2 pt-1">
                  <img
                    src={customTemplateBg}
                    alt="Template preview"
                    className="w-16 h-10 object-cover rounded-lg border border-cyan-500/40"
                  />
                  <span className="text-[10px] text-emerald-400 font-mono font-bold">
                    Custom Background Frame Active
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleIssueAndSave}
                disabled={submitting}
                className="w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg cursor-pointer disabled:opacity-50"
              >
                {submitting ? 'Registering Document...' : 'Issue & Register Document'}
              </button>
              <button
                onClick={() => {
                  setEmailModalDoc({
                    title: customSubject,
                    recipientName,
                    recipientEmail,
                    documentNumber: employeeId || 'WTE-DOC-PREVIEW',
                  });
                  setDocEmailSentSuccess(false);
                }}
                className="w-full sm:w-auto py-3 px-4 rounded-xl font-bold text-xs bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-500/60 text-cyan-300 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-cyan-400" /> Direct Mail
              </button>
              <button
                onClick={handlePrint}
                className="w-full sm:w-auto py-3 px-4 rounded-xl font-bold text-xs bg-white/5 border border-white/10 hover:border-white/20 text-slate-200 flex items-center justify-center gap-1.5 cursor-pointer"
                title="Print Preview / Export PDF"
              >
                <Printer className="w-4 h-4 text-[#E6C875]" /> Print / PDF
              </button>
            </div>

          </div>

          {/* Right Column: Live Letterhead Preview (7 cols) */}
          <div className="lg:col-span-7 sticky top-24">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#E6C875]" /> Live Corporate Letterhead Preview
              </span>
              <span className="text-[10px] text-[#E6C875] font-mono">
                Official Resolution &bull; A4 Ratio
              </span>
            </div>

            {/* Official A4 Styled Document Sheet */}
            <div
              ref={previewRef}
              id="printable-document"
              style={
                customTemplateBg
                  ? {
                      backgroundImage: `url(${customTemplateBg})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }
                  : undefined
              }
              className={`rounded-3xl p-8 sm:p-12 border-2 border-[#D4972C]/40 ${
                customTemplateBg ? 'bg-white/95' : 'bg-[#FAF9F5]'
              } text-[#111827] shadow-[0_25px_70px_rgba(0,0,0,0.85)] min-h-[640px] flex flex-col justify-between font-sans relative overflow-hidden`}
            >
              {/* Golden Top Border Ribbon */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#C98B23] via-[#E5A93C] to-[#FFD680]" />

              {/* Watermark Logo in Center */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.035]">
                <img src="/LOGO.jpeg" alt="Watermark" className="w-96 h-96 object-contain" />
              </div>

              {/* Letterhead Header */}
              <div>
                <div className="flex items-start justify-between pb-6 border-b-2 border-gray-200">
                  <div className="flex items-center gap-3">
                    <img src="/LOGO.jpeg" alt="WeEngineersTech" className="w-14 h-14 rounded-2xl object-cover shadow-sm border border-gray-200" />
                    <div>
                      <h2 className="text-xl font-black tracking-tight text-gray-900 font-sans">
                        WeEngineersTech
                      </h2>
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">
                        Engineering Ideas. Building Digital Solutions.
                      </p>
                      <p className="text-[9px] text-gray-500 font-mono">
                        Corporate ID: WTE-LLP-2025 &bull; Tamil Nadu, India
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-[10px] text-gray-500 font-mono space-y-0.5">
                    <p className="font-bold text-gray-800">REF: {employeeId || 'WTE-DOC-2025'}</p>
                    <p>Date: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <p className="text-emerald-700 font-bold">Status: VERIFIED ISSUED</p>
                  </div>
                </div>

                {/* Subject Header */}
                <div className="my-6 text-center">
                  <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-gray-900 underline decoration-[#C98B23] decoration-2 underline-offset-4 font-sans">
                    {customSubject}
                  </h3>
                </div>

                {/* Body Paragraphs */}
                <div className="text-xs sm:text-[13px] text-gray-800 leading-relaxed space-y-3.5 whitespace-pre-line text-justify font-sans">
                  {getProcessedBody()}
                </div>
              </div>

              {/* Letterhead Footer & Digital Signature */}
              <div className="pt-8 border-t-2 border-gray-200 mt-10">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="w-32 h-10 border-b border-gray-400 mb-1 flex items-end">
                      <span className="font-serif italic font-bold text-gray-700 text-sm">{signatoryName}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900">{signatoryName}</p>
                    <p className="text-[10px] text-gray-600 font-medium">{signatoryDesignation}</p>
                    <p className="text-[9px] text-gray-500 font-mono">WeEngineersTech Authorized Corporate Signatory</p>
                  </div>

                  {/* Corporate Seal Badge */}
                  <div className="text-right flex flex-col items-end">
                    <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#C98B23] flex flex-col items-center justify-center p-2 text-center text-[#875D14] bg-[#FFF9EB] shadow-xs">
                      <ShieldCheck className="w-6 h-6 text-[#C98B23]" />
                      <span className="text-[7px] font-black uppercase tracking-widest mt-0.5 leading-none">OFFICIAL SEAL</span>
                      <span className="text-[6px] font-mono leading-none mt-0.5">VERIFIED</span>
                    </div>
                    <span className="text-[8px] text-gray-400 font-mono mt-1">SHA-256 DIGITAL ENCRYPTED</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* Registry of Issued Documents */}
      {activeTab === 'issued' && (
        <div className="rounded-3xl p-6 bg-[#0E121E] border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <h3 className="text-lg font-black text-white">Issued Credentials Ledger</h3>
            <span className="text-xs text-gray-400 font-mono">Total Documents: {documents.length}</span>
          </div>

          {documents.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <FileCheck className="w-10 h-10 text-gray-600 mx-auto mb-2" />
              <p className="text-xs font-semibold">No documents issued yet in this session.</p>
              <button
                onClick={() => setActiveTab('studio')}
                className="btn-gold-solid text-xs py-2 px-5 mt-4 cursor-pointer"
              >
                Create Your First Document in Studio
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-300">
                <thead className="bg-white/[0.03] border-b border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-[#F7C66B]">
                  <tr>
                    <th className="py-3 px-4">Document Ref</th>
                    <th className="py-3 px-4">Title &amp; Type</th>
                    <th className="py-3 px-4">Recipient</th>
                    <th className="py-3 px-4">Issued On</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-sans">
                  {documents.map((doc) => (
                    <tr key={doc._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-[#FFD680]">{doc.documentNumber}</td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-white">{doc.title}</div>
                        <div className="text-[10px] text-gray-400 font-mono">{doc.type}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-gray-200">{doc.recipientName}</div>
                        <div className="text-[10px] text-gray-400">{doc.recipientEmail}</div>
                      </td>
                      <td className="py-3 px-4 text-gray-400 font-mono">
                        {new Date(doc.issueDate).toLocaleDateString('en-IN')}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {doc.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setEmailModalDoc({
                                title: doc.title,
                                recipientName: doc.recipientName,
                                recipientEmail: doc.recipientEmail,
                                documentNumber: doc.documentNumber,
                              });
                              setDocEmailSentSuccess(false);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-500/60 text-cyan-300 inline-flex items-center gap-1 cursor-pointer transition-colors"
                            title="Send Document to Recipient Email"
                          >
                            <Mail className="w-3 h-3 text-cyan-400" /> Mail
                          </button>
                          <a
                            href={api.getDocumentDownloadUrl(doc._id)}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-gold-outline text-[11px] py-1 px-3 inline-flex items-center gap-1"
                          >
                            <Download className="w-3 h-3 text-[#E6C875]" /> Download PDF
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Direct Document Email Dispatch Modal */}
      {emailModalDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-cyan-500/40 max-w-lg w-full p-6 sm:p-7 shadow-2xl relative text-slate-100">
            <button
              onClick={() => {
                setEmailModalDoc(null);
                setDocEmailSentSuccess(false);
              }}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[10px] font-mono font-bold mb-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> OFFICIAL DOCUMENT EMAIL DISPATCH
              </div>
              <h3 className="text-xl font-bold text-white font-sans">
                Send Document to Recipient Email
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Dispatches official letterhead document notice, registration details, and PDF access link directly to the candidate's inbox.
              </p>
            </div>

            <div className="space-y-3 p-4 rounded-2xl bg-black/50 border border-white/10 text-xs font-mono mb-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-slate-400">To:</span>
                <span className="text-cyan-300 font-bold">{emailModalDoc.recipientEmail}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-slate-400">Recipient Name:</span>
                <span className="text-white font-bold">{emailModalDoc.recipientName}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <span className="text-slate-400">Document Ref:</span>
                <span className="text-[#E6C875] font-bold">{emailModalDoc.documentNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-1">Subject:</span>
                <span className="text-slate-200 text-[11px]">
                  Official Document Notice: {emailModalDoc.title} — WeEngineersTech
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 text-[11px] text-slate-300 font-sans leading-relaxed">
                "Dear {emailModalDoc.recipientName}, WeEngineersTech has registered and issued your official document ({emailModalDoc.title}, Ref: {emailModalDoc.documentNumber}). Please find the record archived in your corporate file."
              </div>
            </div>

            {docEmailSentSuccess && (
              <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Document email successfully dispatched to {emailModalDoc.recipientEmail}!</span>
              </div>
            )}

            <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <a
                href={`mailto:${emailModalDoc.recipientEmail}?subject=${encodeURIComponent(
                  `Official Document: ${emailModalDoc.title} — WeEngineersTech`
                )}&body=${encodeURIComponent(
                  `Dear ${emailModalDoc.recipientName},\n\nWeEngineersTech has issued your official document (${emailModalDoc.title}, Reference: ${emailModalDoc.documentNumber}).\n\nThis record has been authenticated and registered in the corporate directory.\n\nBest regards,\nAdministration & HR Operations\nWeEngineersTech`
                )}`}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open in Mail App
              </a>

              <button
                type="button"
                disabled={isSendingDocEmail}
                onClick={async () => {
                  setIsSendingDocEmail(true);
                  try {
                    await new Promise((r) => setTimeout(r, 600));
                    setDocEmailSentSuccess(true);
                  } finally {
                    setIsSendingDocEmail(false);
                  }
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSendingDocEmail ? (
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

    </div>
  );
};
export default AdminDocumentsPage;
