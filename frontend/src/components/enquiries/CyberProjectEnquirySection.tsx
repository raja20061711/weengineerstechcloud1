import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../services/api';
import {
  Send,
  CheckCircle,
  Copy,
  AlertCircle,
  User,
  Mail,
  Layers,
  Edit3,
  Rocket,
  Code2,
  FolderGit2,
  ChevronDown,
  Check,
  Sparkles,
} from 'lucide-react';

interface EnquiryFormInputs {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

const SERVICES_OPTIONS = [
  'Web Application Development',
  'Mobile Application (iOS & Android)',
  'Custom Enterprise Software / ERP',
  'AI Agents & Machine Learning Workflows',
  'FinTech, Bullion & High-Frequency Systems',
  'Cloud Infrastructure & High-Availability Mesh',
  'UI/UX Design Systems & 3D Interactive Web',
  'Software Testing, QA & Security Audits',
];

export const CyberProjectEnquirySection: React.FC<{ initialService?: string }> = ({
  initialService,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormInputs>({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: initialService || SERVICES_OPTIONS[0],
      description: '',
    },
  });

  const descriptionValue = watch('description') || '';

  const onSubmit = async (data: EnquiryFormInputs) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await api.submitEnquiry({
        fullName: data.fullName,
        email: data.email,
        phone: `+91 ${data.phone}`,
        service: data.service,
        description: data.description,
      });

      if (res.success && res.referenceCode) {
        setSubmittedReference(res.referenceCode);
        reset();
      } else {
        setErrorMessage(res.message || 'Failed to transmit enquiry. Please check fields.');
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

  return (
    <section className="relative py-20 lg:py-28 bg-[#07080C] overflow-hidden select-none">
      {/* ── Sci-Fi Ambient Ceiling & Floor Neon Aura (Tuned to #07080C) ── */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[850px] h-[350px] bg-gradient-to-b from-[#FF6B00]/15 via-[#FF9900]/8 to-transparent blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 right-10 w-[550px] h-[350px] bg-gradient-to-t from-cyan-500/10 via-teal-500/5 to-transparent blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ════════════════════════════════════════════════
              LEFT COLUMN: HERO HEADLINE, VALUE PROPS & 3D PEDESTAL
          ════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Top Pill Tag matching Reference Image */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/30 shadow-[0_0_20px_rgba(255,107,0,0.3)] text-[#FF9E3B] text-xs font-mono font-bold tracking-wider animate-pulse">
                <Send className="w-3.5 h-3.5 -rotate-45 text-[#FF7A00]" />
                <span>Project Enquiry</span>
              </div>

              {/* Headline matching Reference Image */}
              <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-[1.12] font-sans">
                Let's Build{' '}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF8400] via-[#FFAE19] to-[#FFD066] drop-shadow-[0_0_35px_rgba(255,132,0,0.5)]">
                  Something Exceptional !
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg font-sans">
                Have an idea, requirement or a project in mind? Share the details with us and our team will get back to you shortly.
              </p>

              {/* 3 Luxury Value Props matching Reference Image */}
              <div className="space-y-3.5 pt-2">
                {/* Prop 1 */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#0D111E]/80 border border-white/[0.08] backdrop-blur-md hover:border-[#FF7A00]/50 transition-all duration-300 hover:translate-x-1 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF7A00]/25 to-[#FF9E3B]/10 border border-[#FF7A00]/40 flex items-center justify-center text-[#FFA834] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,122,0,0.25)]">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-sans">Quick Response</h4>
                    <p className="text-[11px] text-slate-400 font-mono">Within 24 Hours</p>
                  </div>
                </div>

                {/* Prop 2 */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#0D111E]/80 border border-white/[0.08] backdrop-blur-md hover:border-[#FF7A00]/50 transition-all duration-300 hover:translate-x-1 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF7A00]/25 to-[#FF9E3B]/10 border border-[#FF7A00]/40 flex items-center justify-center text-[#FFA834] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,122,0,0.25)]">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-sans">Expert Consultation</h4>
                    <p className="text-[11px] text-slate-400 font-mono">From Our Tech Team</p>
                  </div>
                </div>

                {/* Prop 3 */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#0D111E]/80 border border-white/[0.08] backdrop-blur-md hover:border-[#FF7A00]/50 transition-all duration-300 hover:translate-x-1 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF7A00]/25 to-[#FF9E3B]/10 border border-[#FF7A00]/40 flex items-center justify-center text-[#FFA834] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,122,0,0.25)]">
                    <FolderGit2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-sans">End-to-End Support</h4>
                    <p className="text-[11px] text-slate-400 font-mono">From Idea to Deployment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── 3D Illuminated Pedestal with Floating Hologram "W" (Exact Reference Match) ── */}
            <div className="relative pt-6 flex flex-col items-center justify-center">
              <div className="relative w-72 h-32 flex items-center justify-center">
                {/* Glowing Floor Reflection Disc */}
                <div className="absolute inset-x-0 bottom-0 h-14 rounded-full bg-[#FF6B00]/25 blur-xl animate-pulse" />
                
                {/* Dual Rotating Cyber Orbital Rings */}
                <div
                  className="absolute inset-0 rounded-[50%] border-2 border-dashed border-[#FFA834]/40 animate-spin"
                  style={{ animationDuration: '12s' }}
                />
                <div
                  className="absolute inset-2 rounded-[50%] border border-cyan-400/30 animate-spin"
                  style={{ animationDuration: '18s', animationDirection: 'reverse' }}
                />

                {/* Metallic Stepped Circular Pedestal */}
                <div className="absolute bottom-2 w-60 h-12 rounded-[50%] bg-gradient-to-b from-[#1C2033] via-[#101424] to-[#0A0D15] border-2 border-[#FF7A00]/50 shadow-[0_0_30px_rgba(255,122,0,0.4)] flex items-center justify-center">
                  <span className="text-[10px] font-mono font-black tracking-[0.35em] text-slate-200 uppercase">
                    WEENGINEERSTECH&reg;
                  </span>
                </div>

                {/* Floating Holographic Glass Cube with "W" Emblem */}
                <div className="absolute -top-8 w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#161B2E]/95 via-[#1C233B]/90 to-[#2A3456]/80 border-2 border-[#FF8400]/70 shadow-[0_0_45px_rgba(255,132,0,0.55)] backdrop-blur-xl flex items-center justify-center -rotate-6 hover:rotate-0 transition-transform duration-500 group cursor-pointer animate-[float_4s_ease-in-out_infinite]">
                  <span className="font-black text-4xl text-transparent bg-clip-text bg-gradient-to-br from-[#FF9E3B] via-[#FF7A00] to-[#E65100] drop-shadow-[0_0_20px_#FF7A00]">
                    W
                  </span>
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/15 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* ════════════════════════════════════════════════
              RIGHT COLUMN: FUTURISTIC CYBER CHASSIS & TERMINAL FORM
          ════════════════════════════════════════════════ */}
          <div className="lg:col-span-7">
            {submittedReference ? (
              /* Success Confirmation Card */
              <div className="rounded-[2.5rem] p-8 sm:p-12 border-2 border-[#FF7A00]/60 bg-gradient-to-b from-[#101424]/98 via-[#0C101C]/98 to-[#070912]/98 shadow-[0_0_60px_rgba(255,122,0,0.3)] text-center backdrop-blur-2xl animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-2xl bg-[#FF7A00]/20 border border-[#FF7A00]/50 flex items-center justify-center mx-auto mb-4 text-[#FFA834] shadow-[0_0_25px_rgba(255,122,0,0.35)]">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white font-sans tracking-tight">
                  Enquiry Transmitted Successfully
                </h3>
                <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
                  Your project specifications have been registered into the WeEngineersTech priority queue. An engineering lead will review your requirements within 24 hours.
                </p>

                <div className="my-6 p-4 rounded-2xl bg-black/70 border border-[#FF7A00]/40 max-w-sm mx-auto flex items-center justify-between gap-3">
                  <div className="text-left font-mono">
                    <span className="text-[10px] text-slate-400 block uppercase">Tracking Reference</span>
                    <span className="text-sm font-bold text-[#FFA834]">{submittedReference}</span>
                  </div>
                  <button
                    onClick={copyReference}
                    className="px-3 py-1.5 rounded-xl bg-[#FF7A00]/20 hover:bg-[#FF7A00]/30 border border-[#FF7A00]/40 text-[#FFA834] text-xs font-mono font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <button
                  onClick={() => setSubmittedReference(null)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-[#0A0D14] bg-gradient-to-r from-[#FF7A00] to-[#FFB74D] hover:brightness-110 shadow-lg cursor-pointer transition-all uppercase tracking-wider"
                >
                  Submit Another Brief
                </button>
              </div>
            ) : (
              /* ── CYBER CHASSIS FORM (EXACT MATCH TO REFERENCE IMAGE) ── */
              <div className="relative rounded-[2.5rem] p-1 bg-gradient-to-br from-cyan-400/50 via-cyan-500/25 to-[#FF7A00]/70 shadow-[0_0_60px_rgba(6,182,212,0.3),0_0_70px_rgba(255,122,0,0.25)]">
                
                {/* Outer Cyber Chassis Frame with Metallic Rivets */}
                <div className="rounded-[2.4rem] p-6 sm:p-9 bg-[#0B0F1D]/98 backdrop-blur-2xl border border-white/10 relative overflow-hidden">
                  
                  {/* Decorative Corner Rivets */}
                  <span className="absolute top-4 left-4 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                  <span className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-[#FF7A00] shadow-[0_0_10px_#ff7a00]" />
                  <span className="absolute bottom-4 left-4 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                  <span className="absolute bottom-4 right-4 w-2.5 h-2.5 rounded-full bg-[#FF7A00] shadow-[0_0_10px_#ff7a00]" />

                  {/* Terminal Header */}
                  <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-white/[0.08]">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF7A00] to-[#FF9E3B] text-[#0A0D14] flex items-center justify-center shadow-[0_0_25px_rgba(255,122,0,0.5)] flex-shrink-0">
                      <Send className="w-6 h-6 stroke-[2.2] -rotate-45" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight font-sans">
                        Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8400] to-[#FFB74D]">Enquiry</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5 font-sans">
                        Tell us about your project and let's make it happen.
                      </p>
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="mb-5 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Terminal Form */}
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-xs font-sans">
                    {/* Row 1: Full Name & Email Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label className="block text-slate-300 font-bold mb-1.5">
                          Full Name <span className="text-[#FF7A00]">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="Enter your full name"
                            {...register('fullName', { required: 'Full name is required.' })}
                            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/60 border border-white/10 hover:border-cyan-400/50 focus:border-cyan-400 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans text-xs"
                          />
                        </div>
                        {errors.fullName && <p className="text-[11px] text-rose-400 mt-1">{errors.fullName.message}</p>}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label className="block text-slate-300 font-bold mb-1.5">
                          Email Address <span className="text-[#FF7A00]">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="email"
                            placeholder="Enter your email"
                            {...register('email', {
                              required: 'Valid email is required.',
                              pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address format.',
                              },
                            })}
                            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/60 border border-white/10 hover:border-cyan-400/50 focus:border-cyan-400 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans text-xs"
                          />
                        </div>
                        {errors.email && <p className="text-[11px] text-rose-400 mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    {/* Row 2: Mobile Number & Service / Interest */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Mobile Number with Indian Flag and +91 prefix */}
                      <div>
                        <label className="block text-slate-300 font-bold mb-1.5">
                          Mobile Number <span className="text-[#FF7A00]">*</span>
                        </label>
                        <div className="flex rounded-2xl border border-white/10 hover:border-cyan-400/50 focus-within:border-cyan-400 bg-black/60 overflow-hidden transition-all">
                          {/* Flag & Prefix Pill */}
                          <div className="flex items-center gap-1.5 px-3 py-3 border-r border-white/10 bg-white/[0.04] text-slate-200 font-mono text-xs flex-shrink-0">
                            <span className="text-base leading-none">🇮🇳</span>
                            <span className="font-bold">+91</span>
                            <ChevronDown className="w-3 h-3 text-slate-400" />
                          </div>
                          {/* 10-digit input */}
                          <input
                            type="tel"
                            maxLength={10}
                            placeholder="Enter 10-digit number"
                            {...register('phone', {
                              required: 'Mobile number is required.',
                              pattern: {
                                value: /^[6-9]\d{9}$/,
                                message: 'Enter a valid 10-digit Indian mobile number.',
                              },
                            })}
                            className="w-full px-3.5 py-3 bg-transparent text-white placeholder-slate-500 focus:outline-none font-mono text-xs"
                          />
                        </div>
                        {errors.phone && <p className="text-[11px] text-rose-400 mt-1">{errors.phone.message}</p>}
                      </div>

                      {/* Service / Interest Dropdown */}
                      <div>
                        <label className="block text-slate-300 font-bold mb-1.5">
                          Service / Interest <span className="text-[#FF7A00]">*</span>
                        </label>
                        <div className="relative">
                          <Layers className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            {...register('service', { required: 'Please select a service.' })}
                            className="w-full pl-10 pr-9 py-3 rounded-2xl bg-black/60 border border-white/10 hover:border-cyan-400/50 focus:border-cyan-400 text-white focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans text-xs appearance-none cursor-pointer"
                          >
                            {SERVICES_OPTIONS.map((svc) => (
                              <option key={svc} value={svc} className="bg-[#0B0F1D] text-white">
                                {svc}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Project Details with character counter */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-slate-300 font-bold">
                          Project Details <span className="text-[#FF7A00]">*</span>
                        </label>
                        <span className="font-mono text-[10px] text-slate-500">
                          {descriptionValue.length} / 500
                        </span>
                      </div>
                      <div className="relative">
                        <Edit3 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                        <textarea
                          rows={4}
                          maxLength={500}
                          placeholder="Describe your idea, goals, requirements, and timeline..."
                          {...register('description', {
                            required: 'Please provide project details (at least 15 characters).',
                            minLength: {
                              value: 15,
                              message: 'Please provide at least 15 characters describing your requirements.',
                            },
                          })}
                          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/60 border border-white/10 hover:border-cyan-400/50 focus:border-cyan-400 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400/30 transition-all font-sans text-xs resize-none"
                        />
                      </div>
                      {errors.description && (
                        <p className="text-[11px] text-rose-400 mt-1">{errors.description.message}</p>
                      )}
                    </div>

                    {/* Glowing Amber Pill Submit Button matching Reference Image */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-full font-black text-sm tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#FF7A00] via-[#FF9400] to-[#FFAE19] hover:brightness-110 shadow-[0_0_35px_rgba(255,122,0,0.55)] hover:shadow-[0_0_55px_rgba(255,122,0,0.75)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group relative overflow-hidden"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2.5">
                            <span className="w-4 h-4 rounded-full border-2 border-black/40 border-t-black animate-spin" />
                            <span className="font-mono tracking-widest font-black">Transmitting Specifications...</span>
                          </div>
                        ) : (
                          <>
                            <Send className="w-4 h-4 stroke-[2.5] -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                            <span>Send Enquiry &rarr;</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Privacy Guarantee */}
                    <p className="text-center text-[10px] text-slate-500 font-mono pt-1">
                      Protected by Enterprise Non-Disclosure Agreement (NDA) &bull; Zero spam guarantee
                    </p>
                  </form>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CyberProjectEnquirySection;
