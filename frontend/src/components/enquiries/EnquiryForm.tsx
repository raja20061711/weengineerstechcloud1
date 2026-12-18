import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../services/api';
import { InternationalPhoneInput } from '../ui/InternationalPhoneInput';
import {
  Send,
  CheckCircle,
  Copy,
  AlertCircle,
  User,
  Mail,
  Building,
  Briefcase,
  Layers,
  Phone,
  MessageSquare,
  ShieldCheck,
  Check
} from 'lucide-react';

interface EnquiryFormInputs {
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  service: string;
  budget?: string;
  timeline?: string;
  description: string;
  preferredContactMethod: 'email' | 'phone' | 'whatsapp';
  consent: boolean;
}

const SERVICES_LIST = [
  'Custom Software Development',
  'Website Development',
  'Full-Stack Web Development',
  'Mobile Application Development',
  'AI & Machine Learning Solutions',
  'Cloud & DevOps Architecture',
  'UI/UX Design & Prototyping',
  'E-commerce Development',
  'Database Solutions & Architecture',
  'IT & Architecture Consulting',
  'Cybersecurity & Auditing',
  'Software Maintenance & Support',
];

const SCOPE_OPTIONS = [
  'Prefer not to specify',
  'Startup MVP / Agile Prototype',
  'Production Web Platform',
  'Cross-Platform Mobile App (iOS & Android)',
  'Enterprise Cloud & High-Availability Mesh',
  'Intelligent AI Workflow & Automation',
];

export const EnquiryForm: React.FC<{ initialService?: string }> = ({ initialService }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormInputs>({
    defaultValues: {
      service: initialService || SERVICES_LIST[0],
      preferredContactMethod: 'email',
      budget: SCOPE_OPTIONS[0],
    },
  });

  const onSubmit = async (data: EnquiryFormInputs) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await api.submitEnquiry({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        companyName: data.companyName,
        service: data.service,
        budget: data.budget,
        timeline: data.timeline,
        description: data.description,
      });

      if (res.success && res.referenceCode) {
        setSubmittedReference(res.referenceCode);
        reset();
      } else {
        setErrorMessage(res.message || 'Failed to submit enquiry. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'A network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyReference = () => {
    if (submittedReference) {
      navigator.clipboard.writeText(submittedReference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (submittedReference) {
    return (
      <div className="rounded-3xl p-8 sm:p-12 border border-[#D4972C]/25 bg-[#0E1322] text-center shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-2xl bg-[#D4972C]/10 text-[#E6C875] flex items-center justify-center mx-auto mb-4 border border-[#D4972C]/25">
          <CheckCircle className="w-8 h-8" />
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold text-[#0A0D14] bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] mb-3 shadow-sm">
          <CheckCircle className="w-3.5 h-3.5" /> Project Enquiry Registered
        </span>

        <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 font-sans tracking-tight">
          Specifications Transmitted Successfully
        </h3>

        <p className="text-slate-300 max-w-lg mx-auto text-xs sm:text-sm leading-relaxed mb-8">
          Your project specifications have been logged securely. Our senior engineering architect will review your technical scope and contact you within 24 business hours.
        </p>

        <div className="bg-[#0A0D18] border border-[#D4972C]/25 rounded-2xl p-6 max-w-md mx-auto mb-8 text-left shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[#E6C875] uppercase tracking-widest font-mono">
              Official Tracking Code
            </span>
            <span className="flex items-center gap-1 text-[10px] text-slate-400">
              <ShieldCheck className="w-3 h-3 text-[#D4972C]" /> SHA-256 Verified
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 mt-1">
            <span className="text-xl sm:text-2xl font-mono font-black text-white tracking-wider">
              {submittedReference}
            </span>
            <button
              onClick={copyReference}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#D4972C] hover:bg-[#E6C875] text-[#0A0D14] transition-all cursor-pointer shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" /> Copy Code
                </>
              )}
            </button>
          </div>
        </div>

        <button
          onClick={() => setSubmittedReference(null)}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-xs font-bold text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-md transition-all cursor-pointer"
        >
          Submit Another Project Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="relative rounded-3xl p-6 sm:p-10 md:p-12 border border-[#D4972C]/20 bg-[#0E1322]/95 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_20px_rgba(212,151,44,0.06)] backdrop-blur-xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {errorMessage && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Row 1: Full Name & Work Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="min-w-0">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Full Name <span className="text-[#D4972C]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="e.g. Eleanor Vance"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-slate-500 bg-[#080B14] border transition-all duration-200 focus:outline-none ${
                  errors.fullName
                    ? 'border-amber-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20'
                    : 'border-white/10 hover:border-white/20 focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20'
                }`}
                {...register('fullName', { required: 'Please enter your full name.' })}
              />
            </div>
            {errors.fullName && <p className="text-xs text-amber-400 mt-1.5">{errors.fullName.message}</p>}
          </div>

          <div className="min-w-0">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Work Email <span className="text-[#D4972C]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                placeholder="e.g. eleanor@company.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-slate-500 bg-[#080B14] border transition-all duration-200 focus:outline-none ${
                  errors.email
                    ? 'border-amber-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20'
                    : 'border-white/10 hover:border-white/20 focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20'
                }`}
                {...register('email', {
                  required: 'Please enter your work email.',
                  pattern: { value: /^\S+@\S+$/i, message: 'Please enter a valid email address.' },
                })}
              />
            </div>
            {errors.email && <p className="text-xs text-amber-400 mt-1.5">{errors.email.message}</p>}
          </div>
        </div>

        {/* Row 2: Company & Service */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="min-w-0">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Company / Organization (Optional)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Building className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="e.g. Strata Logistics Inc."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-slate-500 bg-[#080B14] border border-white/10 hover:border-white/20 focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20 transition-all duration-200 focus:outline-none"
                {...register('companyName')}
              />
            </div>
          </div>

          <div className="min-w-0">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Service of Interest <span className="text-[#D4972C]">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Briefcase className="w-4 h-4" />
              </div>
              <select
                className="w-full pl-10 pr-10 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-white bg-[#080B14] border border-white/10 hover:border-white/20 focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20 transition-all duration-200 focus:outline-none appearance-none cursor-pointer truncate"
                {...register('service', { required: 'Please choose a service.' })}
              >
                {SERVICES_LIST.map((svc) => (
                  <option key={svc} value={svc} className="text-slate-100 bg-[#0E1322] py-2">
                    {svc}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Project Scale & Phone (Clean separation with min-w-0 so phone input never collides) */}
        <div className="grid grid-cols-1 gap-5">
          <div className="min-w-0">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Phone / WhatsApp (Worldwide Supported)
            </label>
            <InternationalPhoneInput
              value={watch('phone') || ''}
              onChange={(val) => setValue('phone', val)}
              placeholder="e.g. 9876543210"
            />
          </div>

          <div className="min-w-0">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Project Architecture Scope (Optional)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Layers className="w-4 h-4 text-[#D4972C]" />
              </div>
              <select
                className="w-full pl-10 pr-10 py-2.5 rounded-xl text-xs sm:text-sm font-sans text-white bg-[#080B14] border border-white/10 hover:border-white/20 focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20 transition-all duration-200 focus:outline-none appearance-none cursor-pointer truncate"
                {...register('budget')}
              >
                {SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="text-slate-100 bg-[#0E1322] py-2">
                    {opt}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Row 4: Description */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            Project Parameters &amp; Details <span className="text-[#D4972C]">*</span>
          </label>
          <div className="relative">
            <textarea
              rows={4}
              placeholder="Describe your technical requirements, key features, target timeline, or existing tech stack..."
              className={`w-full p-4 rounded-xl text-xs sm:text-sm font-sans text-white placeholder-slate-500 bg-[#080B14] border resize-none transition-all duration-200 focus:outline-none ${
                errors.description
                  ? 'border-amber-400 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20'
                  : 'border-white/10 hover:border-white/20 focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20'
              }`}
              {...register('description', {
                required: 'Please describe your project (at least 10 characters).',
                minLength: { value: 10, message: 'Please describe your project (at least 10 characters).' },
              })}
            />
          </div>
          {errors.description && <p className="text-xs text-amber-400 mt-1.5">{errors.description.message}</p>}
        </div>

        {/* Consent Checkbox */}
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
          <input
            type="checkbox"
            id="consent"
            {...register('consent', { required: 'Consent is required to process enquiry.' })}
            className="mt-0.5 w-4 h-4 rounded border-white/20 text-[#D4972C] focus:ring-[#D4972C] cursor-pointer accent-[#D4972C]"
          />
          <label htmlFor="consent" className="text-xs text-slate-400 cursor-pointer leading-relaxed font-sans">
            I consent to WeEngineersTech reviewing my project specifications and contacting me regarding technical proposals under strict non-disclosure terms.
          </label>
        </div>
        {errors.consent && <p className="text-xs text-amber-400">{errors.consent.message}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="relative overflow-hidden w-full py-4 rounded-full font-bold text-xs sm:text-sm tracking-wider uppercase text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-[0_4px_25px_rgba(201,142,42,0.35)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full border-2 border-black/30 border-t-black border-r-black animate-spin" />
              <span className="font-extrabold tracking-widest animate-pulse font-mono">
                Transmitting Brief &bull; Securing SLA...
              </span>
            </div>
          ) : (
            <>
              <Send className="w-4 h-4 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              <span>Submit Technical Project Enquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
