import React, { useState } from 'react';
import {
  Search,
  Compass,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Terminal,
  Activity,
  GitBranch,
} from 'lucide-react';

interface StageData {
  id: string;
  stepNumber: string;
  name: string;
  shortTag: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  deliverables: string[];
  specs: { label: string; val: string }[];
  accentColor: string;
}

const STAGES: StageData[] = [
  {
    id: 'stage-1',
    stepNumber: '01',
    name: 'Discovery & Scope',
    shortTag: 'ANALYSIS',
    subtitle: 'Business Requirements & Architectural Baseline',
    icon: Search,
    description:
      'We conduct deep-dive technical workshops, interview stakeholders, evaluate regulatory constraints, and outline full system specifications before writing a single line of code.',
    deliverables: [
      'Comprehensive Product Requirement Document (PRD)',
      'User Personas & System Boundary Maps',
      'Technical Feasibility & Cost-Optimization Audit',
    ],
    specs: [
      { label: 'SLA Review', val: '< 24 Hours' },
      { label: 'Documentation', val: 'Full PRD Specs' },
      { label: 'Stakeholder Alignment', val: '100% Sign-Off' },
    ],
    accentColor: '#D4972C',
  },
  {
    id: 'stage-2',
    stepNumber: '02',
    name: 'System Architecture',
    shortTag: 'BLUEPRINT',
    subtitle: 'Data Modeling & High-Availability Mesh',
    icon: Compass,
    description:
      'Designing normalized PostgreSQL relational schemas, distributed microservices, multi-region cloud topology, authentication boundaries, and fault-tolerant APIs.',
    deliverables: [
      'Normalized PostgreSQL Relational Schemas & RLS Rules',
      'High-Concurrency Cloud Architecture Diagrams',
      'Milestone Execution Schedule with Critical Path Analysis',
    ],
    specs: [
      { label: 'Database Design', val: 'PostgreSQL 16' },
      { label: 'Security Protocols', val: 'Dual MFA / RLS' },
      { label: 'Availability Target', val: '99.99% Uptime' },
    ],
    accentColor: '#FFAE19',
  },
  {
    id: 'stage-3',
    stepNumber: '03',
    name: 'UI/UX & Design Systems',
    shortTag: 'ERGONOMICS',
    subtitle: 'High-Fidelity Component Prototypes',
    icon: Palette,
    description:
      'Crafting cohesive corporate design tokens, accessible components (WCAG AA), responsive breakpoints, and interactive 3D web experiences tailored to your brand identity.',
    deliverables: [
      'Interactive Figma Master Component Library',
      'Design Token Specifications (Tokens Studio / Tailwind)',
      'Multi-Device Click-Through Micro-Interactions',
    ],
    specs: [
      { label: 'Color Contrast', val: 'WCAG 2.1 AA' },
      { label: 'Token Scale', val: 'Tailwind Semantic' },
      { label: 'Motion Specs', val: '60 FPS Transitions' },
    ],
    accentColor: '#E6C875',
  },
  {
    id: 'stage-4',
    stepNumber: '04',
    name: 'Agile Engineering',
    shortTag: 'DEVELOPMENT',
    subtitle: 'Type-Safe Modular Sprint Execution',
    icon: Code2,
    description:
      'Rapid bi-weekly sprints leveraging React 19, TypeScript, scalable serverless endpoints, optimized relational queries, and automated unit/integration test suites.',
    deliverables: [
      'Production-Ready Modular Codebase (100% TypeScript)',
      'Automated CI/CD Workflows & Test Coverage Reports',
      'Comprehensive REST / GraphQL Documentation',
    ],
    specs: [
      { label: 'Type Coverage', val: 'Strict 100%' },
      { label: 'Code Reviews', val: '2-Architect Signoff' },
      { label: 'Sprint Velocity', val: 'Bi-Weekly Releases' },
    ],
    accentColor: '#38BDF8',
  },
  {
    id: 'stage-5',
    stepNumber: '05',
    name: 'QA & Penetration Security',
    shortTag: 'VERIFICATION',
    subtitle: 'Zero-Vulnerability Quality Assurance',
    icon: ShieldCheck,
    description:
      'Simulating extreme load, automated end-to-end user journeys, OWASP top 10 security audits, cross-browser compatibility, and SQL/XSS penetration defense.',
    deliverables: [
      'Penetration Testing & Security Vulnerability Report',
      'Concurrency & Stress Testing Benchmarks',
      'Automated Cypress / Playwright Regression Suites',
    ],
    specs: [
      { label: 'Audit Standard', val: 'OWASP Top 10' },
      { label: 'Load Capacity', val: '10,000+ Concurrent' },
      { label: 'Security Grade', val: 'Enterprise A+' },
    ],
    accentColor: '#34D399',
  },
  {
    id: 'stage-6',
    stepNumber: '06',
    name: 'Zero-Downtime Launch',
    shortTag: 'DEPLOYMENT',
    subtitle: 'Edge Infrastructure & Ongoing SLA',
    icon: Rocket,
    description:
      'Deploying across globally distributed CDN edge nodes with real-time telemetry, automated database backups, automated rollbacks, and 24/7 technical monitoring.',
    deliverables: [
      'Global Cloud CDN Deployment & DNS Optimization',
      'Real-Time Telemetry Dashboard & Alerting System',
      'Architectural Handover Documentation & 24h SLA',
    ],
    specs: [
      { label: 'Deployment Method', val: 'Blue-Green / Canary' },
      { label: 'Observability', val: 'Live Telemetry' },
      { label: 'Engineering SLA', val: '24/7 Response' },
    ],
    accentColor: '#F59E0B',
  },
];

export const InteractiveProcessPipeline: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeStage = STAGES[selectedIdx];
  const ActiveIcon = activeStage.icon;

  return (
    <div className="w-full relative select-none font-sans">
      {/* ── Advanced High-Tech Header ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/30 flex items-center justify-center text-[#E6C875]">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6C875] block">
              SYSTEM ARCHITECTURE LIFECYCLE
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Disciplined Engineering Pipeline
            </h3>
          </div>
        </div>

        {/* Telemetry Live Status */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-slate-300 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-400">ACTIVE STAGE:</span>
          <span className="font-bold text-[#E6C875]">
            [{activeStage.stepNumber}] {activeStage.shortTag}
          </span>
        </div>
      </div>

      {/* ── High-Tech Stage Selector Node Bar (Interactive Circuit Bus) ── */}
      <div className="relative mb-8">
        {/* Horizontal Circuit Track & Animated Active Progress Beam */}
        <div className="hidden lg:block absolute top-8 left-12 right-12 h-0.5 bg-white/10 pointer-events-none rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D4972C] via-[#E6C875] to-cyan-400 transition-all duration-500 ease-out shadow-[0_0_12px_rgba(212,151,44,0.8)]"
            style={{ width: `${(selectedIdx / (STAGES.length - 1)) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 relative z-10">
          {STAGES.map((stg, i) => {
            const isCurrent = selectedIdx === i;
            const isCompleted = i < selectedIdx;
            const StepIcon = stg.icon;

            return (
              <button
                key={stg.id}
                onClick={() => setSelectedIdx(i)}
                className={`group relative p-3.5 sm:p-4 rounded-2xl transition-all duration-500 text-left cursor-pointer flex flex-col justify-between backdrop-blur-xl ${
                  isCurrent
                    ? 'bg-[#141B2D]/95 border-2 border-[#D4972C] shadow-[0_0_32px_rgba(212,151,44,0.28)] -translate-y-1'
                    : isCompleted
                      ? 'bg-[#0E1525]/85 border border-[#D4972C]/35 hover:border-[#D4972C]/65'
                      : 'bg-[#0A0E18]/75 hover:bg-[#101524]/90 border border-white/10 hover:border-[#D4972C]/40'
                }`}
              >
                {/* Active Indicator Top Light */}
                {isCurrent && (
                  <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-[#E6C875] shadow-[0_0_14px_#E6C875]" />
                )}

                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isCurrent
                        ? 'bg-[#D4972C] text-black shadow-[0_0_18px_rgba(212,151,44,0.55)] scale-105'
                        : isCompleted
                          ? 'bg-[#D4972C]/15 text-[#E6C875] border border-[#D4972C]/30'
                          : 'bg-white/5 text-slate-400 group-hover:text-white group-hover:bg-white/10'
                    }`}
                  >
                    <StepIcon className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span
                    className={`font-mono text-xs font-bold transition-colors ${
                      isCurrent ? 'text-[#E6C875]' : isCompleted ? 'text-[#D4972C]/80' : 'text-slate-500'
                    }`}
                  >
                    {stg.stepNumber}
                  </span>
                </div>

                <div>
                  <span className="text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase block">
                    {stg.shortTag}
                  </span>
                  <p
                    className={`text-xs font-bold font-sans mt-0.5 leading-snug line-clamp-1 transition-colors ${
                      isCurrent ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {stg.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Advanced Cyber Inspection Terminal (Central Detailed Breakdown with Blur & Glass Transitions) ── */}
      <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-[#D4972C]/45 via-white/10 to-cyan-500/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
        <div className="rounded-[1.45rem] p-6 sm:p-8 bg-gradient-to-b from-[#0E1322]/90 via-[#0A0D17]/95 to-[#060810]/95 backdrop-blur-3xl border border-white/10 relative overflow-hidden">
          
          {/* Multi-layer Dynamic Blur Glow Orbs */}
          <div
            className="pointer-events-none absolute -right-16 -top-16 w-80 h-80 rounded-full blur-[110px] transition-all duration-700 opacity-30"
            style={{ backgroundColor: activeStage.accentColor }}
          />
          <div className="pointer-events-none absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-[#D4972C]/15 blur-[120px] transition-all duration-700" />

          <div key={activeStage.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10 animate-blur-in">
            {/* Left 7 Columns: Stage Detail, Narrative & Deliverables */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/30 text-[#E6C875] text-[11px] font-mono font-bold mb-3 backdrop-blur-md">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>PHASE {activeStage.stepNumber} SPECIFICATION</span>
                </div>

                <h4 className="text-xl sm:text-2xl font-extrabold text-white font-sans tracking-tight">
                  {activeStage.name}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#E6C875] font-sans mt-1">
                  {activeStage.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mt-3">
                  {activeStage.description}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="space-y-2.5 pt-3 border-t border-white/[0.08]">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Mandatory Architectural Deliverables:
                </span>
                <div className="space-y-2">
                  {activeStage.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      style={{ animationDelay: `${idx * 70}ms` }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.06] hover:border-[#D4972C]/40 hover:bg-white/[0.05] transition-all duration-300 animate-blur-in"
                    >
                      <div className="w-5 h-5 rounded-md bg-[#D4972C]/20 text-[#E6C875] flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold text-slate-200 font-sans">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Technical Spec Board & Key Quality Metrics */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl p-5 bg-black/45 backdrop-blur-xl border border-white/10 space-y-4 font-mono shadow-inner">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[11px] text-slate-400 uppercase">ENGINEERING TELEMETRY</span>
                  <Activity className="w-4 h-4 text-[#E6C875]" />
                </div>

                {activeStage.specs.map((sp, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs py-1">
                    <span className="text-slate-400">{sp.label}</span>
                    <span className="font-bold text-white bg-white/5 px-2.5 py-0.5 rounded-md border border-white/10 text-[11px]">
                      {sp.val}
                    </span>
                  </div>
                ))}

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#E6C875]">
                  <span>ARCHITECTURAL SLA:</span>
                  <span className="font-bold">VERIFIED PRODUCTION STANDARD</span>
                </div>
              </div>

              {/* Next Phase Quick Action Button */}
              <button
                type="button"
                onClick={() => setSelectedIdx((selectedIdx + 1) % STAGES.length)}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-white/5 to-white/10 hover:from-[#D4972C]/20 hover:to-[#D4972C]/30 border border-white/10 hover:border-[#D4972C]/50 text-white font-sans text-xs font-bold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md group backdrop-blur-md"
              >
                <span>Advance to Phase {STAGES[(selectedIdx + 1) % STAGES.length].stepNumber}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E6C875] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default InteractiveProcessPipeline;
