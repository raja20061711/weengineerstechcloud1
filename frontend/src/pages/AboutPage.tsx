import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { CompanySettingsData } from '../types';
import {
  Shield, Users, Code, Award, CheckCircle2, ArrowRight,
  Heart, Zap, Target, Eye, Compass
} from 'lucide-react';

const CORE_VALUES = [
  { icon: Code,   title: 'Architecture Rigour', desc: 'We plan schemas, state boundaries, and failure handling before writing any production code.' },
  { icon: Shield, title: 'Uncompromised Security', desc: 'mTLS, strict authorization, encrypted databases, and rigorous automated vulnerability scans.' },
  { icon: Users,  title: 'Client Partnership',  desc: 'Direct communication with dedicated engineers. No account manager layers or delayed handoffs.' },
  { icon: Award,  title: 'Delivery Excellence',  desc: 'Zero tolerance for technical debt. We deliver scalable systems that operate reliably under load.' },
];

const TIMELINE = [
  { year: '2023', title: 'Founded with Engineering Vision', desc: 'WeEngineersTech established to build reliable full-stack and cloud software solutions.' },
  { year: '2024', title: 'Enterprise & AI Expansion', desc: 'Scaled into distributed microservices, neural workflow integrations, and complex web applications.' },
  { year: '2025', title: 'Multi-Sector Production Deployments', desc: 'Delivered high-concurrency systems across FinTech, HealthTech, Logistics, and E-Commerce.' },
  { year: '2026', title: 'Global Digital Engineering Collective', desc: 'Pioneering next-generation architecture-first solutions for institutions and growth businesses.' },
];

export const AboutPage: React.FC = () => {
  const [settings, setSettings] = useState<CompanySettingsData | null>(null);

  useEffect(() => {
    api.getSettings()
      .then(res => { if (res.success && res.settings) setSettings(res.settings); })
      .catch(console.error);
  }, []);

  return (
    <div className="pt-[74px] bg-[#07090E] text-slate-100 min-h-screen relative overflow-hidden">

      {/* ── Precision Desktop Vertical Grid Lines ── */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.04]" />
      </div>

      {/* ── Header ── */}
      <section className="relative z-10 border-b border-white/10 py-16 md:py-24 bg-[#0B0F19] overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 rounded-full bg-[#D4972C]/5 blur-[130px]" />

        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#D4972C] animate-pulse" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875]">
              ABOUT US
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
            Built on <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">Technical</span> Excellence<span className="text-[#D4972C]">.</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            WeEngineersTech is a premier digital technology partner delivering enterprise-grade software platforms, custom cloud applications, and AI integrations.
          </p>
        </div>
      </section>

      {/* ── Vision & Mission ── */}
      <section className="relative z-10 py-16 md:py-20 bg-[#07090E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl p-8 sm:p-10 border border-white/10 bg-[#0E1322]/90 shadow-xl hover:shadow-[0_0_20px_rgba(212,151,44,0.1)] hover:border-[#D4972C]/40 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/25 flex items-center justify-center text-[#E6C875] shadow-sm">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white font-heading">Our Mission</h2>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                {settings?.mission ||
                  'To empower modern businesses with resilient, future-proof software architecture that accelerates growth, automates manual bottlenecks, and creates exceptional user experiences.'}
              </p>
            </div>

            <div className="rounded-2xl p-8 sm:p-10 border border-white/10 bg-[#0E1322]/90 shadow-xl hover:shadow-[0_0_20px_rgba(212,151,44,0.1)] hover:border-[#D4972C]/40 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/25 flex items-center justify-center text-[#E6C875] shadow-sm">
                  <Eye className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white font-heading">Our Vision</h2>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                {settings?.vision ||
                  'To be recognized internationally as a premier software engineering collective that bridges complex business logic with elegant, scalable digital product engineering.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="relative z-10 py-16 md:py-20 bg-[#0B0F19] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875]">CORE PRINCIPLES</span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2 font-sans tracking-tight">
              Values That Guide Every Commit<span className="text-[#D4972C]">.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="group rounded-2xl p-7 flex flex-col justify-between border border-white/10 bg-[#0E1322]/90 shadow-xl hover:shadow-[0_10px_25px_rgba(212,151,44,0.1)] hover:border-[#D4972C]/50 transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] flex items-center justify-center mb-5 group-hover:bg-[#D4972C] group-hover:text-black transition-all duration-300 shadow-sm">
                    <val.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 font-sans group-hover:text-[#E6C875] transition-colors">{val.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey Timeline ── */}
      <section className="relative z-10 py-16 md:py-20 bg-[#07090E] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875]">THE TRAJECTORY</span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2 font-sans tracking-tight">
              Our Journey<span className="text-[#D4972C]">.</span>
            </h2>
          </div>

          <div className="space-y-4">
            {TIMELINE.map((t) => (
              <div
                key={t.year}
                className="group rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start sm:items-center border border-white/10 bg-[#0E1322]/90 hover:border-[#D4972C]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="px-4 py-2 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] font-mono font-black text-lg flex-shrink-0 shadow-sm">
                  {t.year}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-sans group-hover:text-[#E6C875] transition-colors">{t.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed font-sans">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="relative z-10 py-16 bg-[#0B0F19] border-t border-white/10 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-white font-sans tracking-tight">
            Build Your Next Product With Us<span className="text-[#D4972C]">.</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto font-sans leading-relaxed">
            Partner with dedicated engineers focused on code quality, scalability, and transparent communication.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.2)] transition-all">
              Get in Touch <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
