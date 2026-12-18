import React from 'react';
import { EnquiryForm } from '../components/enquiries/EnquiryForm';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Layers,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-[74px] bg-[#07080C] text-slate-100 min-h-screen relative overflow-hidden">

      {/* ── Precision Desktop Vertical Grid Lines ── */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.04]" />
      </div>

      {/* ── Header ── */}
      <section className="relative z-10 border-b border-white/10 py-16 md:py-24 bg-[#0B0F19] overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 rounded-full bg-[#D4972C]/5 blur-[130px]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#D4972C] animate-pulse" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875]">
              TECHNICAL CONSULTATION
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight">
            Have an Idea? Let’s <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">Engineer</span> It<span className="text-[#D4972C]">.</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            Tell us what you are building. Consult directly with our software architects to review architecture, scalability constraints, and milestone timelines.
          </p>
        </div>
      </section>

      {/* ── Main Intake & Contact Section ── */}
      <section className="relative z-10 py-16 bg-[#07080C]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Left 5 columns: Contact Info & Direct Access */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875]">
                  DIRECT ARCHITECTURE ACCESS
                </span>
                <h2 className="text-2xl font-bold text-white leading-tight font-sans">
                  Direct Access to Engineering Leadership
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  We eliminate bureaucratic layers. From day one, you consult directly with software architects and technical leads who understand systems architecture, performance, and scaling constraints.
                </p>
              </div>

              {/* Direct Info Cards */}
              <div className="space-y-4">
                <div className="rounded-2xl p-6 flex items-start gap-4 border border-white/10 bg-[#0E1322]/90 shadow-xl backdrop-blur-xl">
                  <div className="w-12 h-12 rounded-xl bg-[#D4972C]/10 text-[#E6C875] flex items-center justify-center flex-shrink-0 border border-[#D4972C]/25 shadow-sm">
                    <Mail className="w-5 h-5 text-[#D4972C]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block font-mono">
                      Direct Inquiries
                    </span>
                    <a
                      href="mailto:contact@weengineers.tech"
                      className="font-bold text-white text-sm hover:text-[#E6C875] transition-colors font-sans"
                    >
                      contact@weengineers.tech
                    </a>
                    <p className="text-[11px] text-[#E6C875] font-medium mt-0.5 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-[#D4972C]" /> Response SLA: Under 24 Business Hours
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl p-6 flex items-start gap-4 border border-white/10 bg-[#0E1322]/90 shadow-xl backdrop-blur-xl">
                  <div className="w-12 h-12 rounded-xl bg-[#D4972C]/10 text-[#E6C875] flex items-center justify-center flex-shrink-0 border border-[#D4972C]/25 shadow-sm">
                    <Phone className="w-5 h-5 text-[#D4972C]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block font-mono">
                      Fast Technical Channel
                    </span>
                    <a
                      href="mailto:contact@weengineers.tech"
                      className="font-bold text-white text-sm hover:text-[#E6C875] transition-colors font-sans"
                    >
                      contact@weengineers.tech
                    </a>
                    <div className="flex gap-2 mt-1">
                      <span className="text-[11px] text-[#E6C875] font-mono">
                        Direct Architectural Consultation &bull; 24h SLA
                      </span>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl p-6 flex items-start gap-4 border border-white/10 bg-[#0E1322]/90 shadow-xl backdrop-blur-xl">
                  <div className="w-12 h-12 rounded-xl bg-[#D4972C]/10 text-[#E6C875] flex items-center justify-center flex-shrink-0 border border-[#D4972C]/25 shadow-sm">
                    <MapPin className="w-5 h-5 text-[#D4972C]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block font-mono">
                      Headquarters
                    </span>
                    <p className="font-bold text-white text-sm font-sans">
                      WeEngineersTech Global Operations
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-sans">
                      Tamil Nadu, India • Engineering &amp; Architecture Lab
                    </p>
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <div className="rounded-2xl p-6 space-y-3 border border-[#D4972C]/20 bg-[#0E1322]/90 shadow-xl backdrop-blur-xl">
                <span className="text-xs font-bold text-white block uppercase tracking-wider flex items-center gap-1.5 font-sans">
                  <ShieldCheck className="w-4 h-4 text-[#D4972C]" /> Our Engineering Guarantee
                </span>
                <div className="space-y-2 text-xs text-slate-300 font-sans">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4972C] flex-shrink-0" />
                    <span>Non-Disclosure Agreement (NDA) signed upon request</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4972C] flex-shrink-0" />
                    <span>Comprehensive technical breakdown before any commercial commitment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4972C] flex-shrink-0" />
                    <span>100% intellectual property assignment guarantee</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 columns: Enquiry Form / Project Intake */}
            <div className="lg:col-span-7">
              <div className="mb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875] mb-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/25">
                  <Layers className="w-3 h-3 text-[#D4972C]" /> SPECIFICATION INTAKE
                </span>
                <h3 className="font-sans font-black text-white text-2xl mt-2">
                  Define Your Project Requirements
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-sans">
                  Every enquiry receives an automated tracking reference code and review from an engineering lead within 24 hours.
                </p>
              </div>

              <EnquiryForm />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
