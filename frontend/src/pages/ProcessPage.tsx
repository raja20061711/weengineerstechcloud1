import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Layout,
  Code2,
  Cpu,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
  LifeBuoy,
  Zap,
  Clock,
  Terminal,
} from 'lucide-react';
import { InteractiveProcessPipeline } from '../components/ui/InteractiveProcessPipeline';

export const ProcessPage: React.FC = () => {
  const deepSteps = [
    {
      num: '01',
      title: 'Discovery & Systems Architecture',
      tagline: 'Technical Scope & Feasibility',
      description:
        'We deconstruct your business workflows, define database schemas, document RESTful endpoints, and align on non-functional requirements such as concurrency and latency benchmarks.',
      deliverables: [
        'System Architecture Document',
        'Data Model & ER Diagrams',
        'API Specification Contract',
        'Fixed Timeline & Milestone Schedule',
      ],
      icon: Compass,
    },
    {
      num: '02',
      title: 'Ergonomic UI/UX & Design Tokens',
      tagline: 'High-Fidelity Prototypes',
      description:
        'Our design engineers craft high-contrast dark interfaces, interactive Figma wireframes, and design systems tailored specifically to your brand guidelines with complete tokens.',
      deliverables: [
        'Clickable Figma Prototypes',
        'Design System Tokens & Components',
        'User Journey Maps & Edge Cases',
        'WCAG Accessibility Compliance',
      ],
      icon: Layout,
    },
    {
      num: '03',
      title: 'Full-Stack Iterative Sprints',
      tagline: 'Production-Grade Engineering',
      description:
        'We develop in disciplined 1-2 week agile sprints with continuous type validation, automated tests, and live staging previews so you see genuine software progress every step of the way.',
      deliverables: [
        'Weekly Working Staging Deployments',
        'Clean TypeScript & React Codebase',
        'Automated Unit & Integration Test Suites',
        'Bi-Weekly Interactive Demos',
      ],
      icon: Code2,
    },
    {
      num: '04',
      title: 'Security Audits & Performance Tuning',
      tagline: 'Zero Vulnerability Benchmark',
      description:
        'Before any public rollout, we conduct strict vulnerability scans, database index profiling, asset optimization, and load stress testing under heavy simulated concurrency.',
      deliverables: [
        'Penetration Test & Vulnerability Report',
        'Lighthouse 95+ Performance Audit',
        'Database Query Profiling & Indexing',
        'mTLS, Rate Limiting & SSL Hardening',
      ],
      icon: ShieldCheck,
    },
    {
      num: '05',
      title: 'Zero-Downtime Deployment & Handover',
      tagline: 'Enterprise Rollout',
      description:
        'We deploy your platform using rolling cloud deployment strategies, configure automated backups, and hand over 100% intellectual property with full repository documentation.',
      deliverables: [
        'Zero-Downtime Production Deployment',
        'Automated Daily Database Backups',
        '100% Source Code & IP Handover',
        'Technical Walkthrough & Architecture Docs',
      ],
      icon: Rocket,
    },
    {
      num: '06',
      title: 'Continuous Monitoring & Maintenance',
      tagline: 'Proactive Retainer Support',
      description:
        'Following launch, we provide ongoing synthetic health checks, security patches, framework upgrades, and feature expansion retainers to keep your systems operating at peak performance.',
      deliverables: [
        '24/7 Automated Uptime Monitoring',
        'Guaranteed SLA Incident Response',
        'Scheduled Dependency & Security Updates',
        'Continuous Feature Velocity Retainers',
      ],
      icon: LifeBuoy,
    },
  ];

  return (
    <div className="pt-[74px] bg-[#070709] text-white min-h-screen relative overflow-hidden">

      {/* ── Precision Desktop 3-Line Vertical Grid ── */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.05]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.05]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.05]" />
      </div>

      {/* ── Page Header Banner ── */}
      <section className="relative z-10 border-b border-white/[0.06] py-16 md:py-24 bg-[#070709] overflow-hidden">
        {/* Ambient Gold Glow Aura */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 rounded-full bg-[#E5A93C]/10 blur-[130px]" />

        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#E5A93C] animate-pulse shadow-[0_0_8px_#E5A93C]" />
            <span className="font-jakarta text-[11px] font-bold uppercase tracking-wider text-[#F7C66B]">
              DISCIPLINED ENGINEERING LIFECYCLE
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white tracking-tight leading-tight font-sans">
            How We <span className="text-[#F7C66B]">Engineer</span> Software<span className="text-[#E5A93C]">.</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            A transparent, sprint-based workflow from technical discovery and cloud architecture to zero-downtime deployment and long-term maintenance.
          </p>
        </div>
      </section>

      {/* ── Engineering Lifecycle Methodology Section ── */}
      <section className="relative z-10 py-16 md:py-20 bg-[#090C14] border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#E6C875] font-mono">Disciplined Engineering</span>
            <h2 className="text-2xl sm:text-3xl font-black font-sans text-white mt-1">
              Explore Our Delivery Lifecycle
            </h2>
            <p className="text-xs text-slate-400 mt-1">Select any phase to inspect key architectural milestones and deliverables.</p>
          </div>

          <InteractiveProcessPipeline />
        </div>
      </section>

      {/* ── Deep Dive Stage Cards (Glassy 3D Effects) ── */}
      <section className="relative z-10 py-20 bg-[#070709]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center mb-12">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5A93C] font-jakarta">Comprehensive Breakdown</span>
            <h2 className="text-3xl font-black font-heading text-white mt-1">Stage Specifications &amp; Deliverables</h2>
          </div>

          {deepSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.num}
                className="group relative rounded-3xl p-8 sm:p-10 border border-[#E5A93C]/25 transition-all duration-500 preserve-3d layer-card-gold"
                style={{
                  background: 'rgba(14, 16, 23, 0.85)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.08), 0 20px 45px -10px rgba(0, 0, 0, 0.9)',
                }}
              >
                {/* Ambient Glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#E5A93C]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                  {/* Glowing 3D Orb Badge */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFD680] via-[#F7C66B] to-[#C98B23] text-black flex items-center justify-center flex-shrink-0 shadow-[0_0_25px_rgba(229,169,60,0.5)] layer-badge-3d">
                    <Icon className="w-8 h-8" />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-mono font-black px-3 py-1 rounded-full bg-[#E5A93C]/15 border border-[#E5A93C]/40 text-[#F7C66B]">
                        STAGE {step.num}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 font-jakarta">
                        {step.tagline}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-white font-heading group-hover:text-[#F7C66B] transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-sm text-gray-300 leading-relaxed font-sans">
                      {step.description}
                    </p>

                    {/* Deliverables Chip Grid */}
                    <div className="pt-4 border-t border-white/10 space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5A93C] font-jakarta">
                        Guaranteed Deliverables:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {step.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-gray-300 font-sans">
                            <CheckCircle2 className="w-4 h-4 text-[#E5A93C] flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Bottom CTA Banner ── */}
      <section className="relative z-10 py-16 bg-[#090C14] border-t border-white/[0.06] text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5A93C]/10 text-[#F7C66B] text-[10px] font-bold uppercase tracking-widest border border-[#E5A93C]/30">
            <Rocket className="w-3.5 h-3.5" /> Ready for Sprint 1?
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-white font-sans tracking-tight">
            Initiate Your Technical Discovery<span className="text-[#E5A93C]">.</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-sans leading-relaxed">
            Schedule an architectural session with our engineering directors. We’ll deliver a clear milestone schedule and scope within 24 hours.
          </p>
          <div className="pt-3">
            <Link to="/contact" className="btn-gold-solid">
              Schedule Technical Consultation <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ProcessPage;
