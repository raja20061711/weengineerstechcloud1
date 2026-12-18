import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RealClientProject } from '../../pages/ProjectsPage';
import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Check,
  Sparkles,
  BookOpen,
} from 'lucide-react';

interface ProjectBookShowcaseProps {
  projects: RealClientProject[];
}

export const ProjectBookShowcase: React.FC<ProjectBookShowcaseProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const total = projects.length;

  // Pure Continuous Auto-Flip (flips every 3.5 seconds automatically without requiring manual triggers)
  useEffect(() => {
    if (total <= 1) return;
    const interval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % total);
        setIsFlipping(false);
      }, 350);
    }, 3800);

    return () => clearInterval(interval);
  }, [total]);

  const currentProject = projects[activeIndex];
  const nextProject = projects[(activeIndex + 1) % total];
  const secondNextProject = projects[(activeIndex + 2) % total];

  if (!currentProject) return null;

  return (
    <div className="relative w-full overflow-hidden py-4 select-none">
      {/* ── 3D Book Stage Container ── */}
      <div className="relative max-w-5xl mx-auto min-h-[460px] flex items-center justify-center [perspective:1400px] px-2 sm:px-4">

        {/* ── Layer 3: Deepest stacked book page behind ── */}
        <div
          className="absolute w-[88%] sm:w-[91%] lg:w-[93%] h-[92%] rounded-3xl bg-[#090C16]/90 border border-[#D4972C]/15 shadow-2xl transition-all duration-700 pointer-events-none"
          style={{
            transform: 'translate3d(32px, 16px, -110px) rotateZ(2deg)',
            opacity: 0.35,
            zIndex: 1,
          }}
        >
          <div className="absolute top-4 right-6 font-mono text-[10px] font-bold text-[#D4972C]/30 truncate max-w-[200px]">
            {secondNextProject?.title}
          </div>
        </div>

        {/* ── Layer 2: Middle stacked book page behind ── */}
        <div
          className="absolute w-[93%] sm:w-[95%] lg:w-[96%] h-[96%] rounded-3xl bg-[#0B0F1C]/95 border border-[#D4972C]/25 shadow-2xl transition-all duration-700 pointer-events-none"
          style={{
            transform: 'translate3d(18px, 8px, -55px) rotateZ(1deg)',
            opacity: 0.65,
            zIndex: 2,
          }}
        >
          <div className="absolute top-4 right-6 font-mono text-xs font-bold text-[#E6C875]/60 flex items-center gap-1.5">
            <span>Next &bull;</span>
            <span className="text-slate-300 truncate max-w-[220px]">{nextProject?.title}</span>
          </div>
        </div>

        {/* ── Active Focal Page (Front of Book Turning Automatically) ── */}
        <div
          className={`relative z-10 w-full rounded-3xl overflow-hidden border border-[#D4972C]/20 bg-gradient-to-br from-[#121626] via-[#0E1322] to-[#080B14] shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_15px_rgba(212,151,44,0.06)] backdrop-blur-xl transition-all duration-500 ${
            isFlipping
              ? '-rotate-y-12 -translate-x-6 scale-95 opacity-50'
              : 'rotate-y-0 translate-x-0 scale-100 opacity-100'
          }`}
        >
          {/* Gold Spine Trim (Left edge of the book - subtle, elegant metallic accent) */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#D4972C]/40 via-[#B87319]/50 to-[#8C5E1E]/30 border-r border-[#D4972C]/20 z-20" />

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[440px]">
            {/* Left Side: Big Visual Book Cover */}
            <div className="lg:col-span-5 relative bg-[#090C15] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between p-6 sm:p-8">
              {currentProject.imageUrl && (
                <img
                  src={currentProject.imageUrl}
                  alt={currentProject.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-75"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1322] via-[#0E1322]/60 to-black/40" />

              {/* Floating Badges */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#E6C875] bg-[#D4972C]/15 border border-[#D4972C]/30 shadow-sm backdrop-blur-md">
                  {currentProject.badge}
                </span>
                <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium text-slate-300 bg-black/75 border border-white/10 shadow-sm backdrop-blur-md">
                  Enterprise Live
                </span>
              </div>

              {/* Bottom Industry Details on Cover */}
              <div className="relative z-10 pt-24 sm:pt-32">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#E6C875]/80 block mb-1">
                  CLIENT INDUSTRY
                </span>
                <p className="text-xs font-bold text-white font-sans">
                  {currentProject.clientIndustry}
                </p>
              </div>
            </div>

            {/* Right Side: Page Content */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-3">
                  <span className="text-xs font-mono font-semibold text-[#E6C875] tracking-wider uppercase">
                    {currentProject.category}
                  </span>
                  <span className="text-xs font-mono font-medium text-slate-400">
                    EDITION 2026 &bull; {activeIndex + 1}/{total}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans mb-3">
                  {currentProject.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-4">
                  {currentProject.description}
                </p>

                {/* Architecture Standard */}
                <div className="p-3 rounded-2xl bg-black/40 border border-white/10 mb-4 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4972C]" /> Architecture Standard:
                  </span>
                  <span className="text-xs font-medium text-[#E6C875] font-mono">
                    Enterprise Production Grade
                  </span>
                </div>

                {/* Verified Deliverables */}
                <div className="space-y-1.5 mb-4">
                  <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400">
                    VERIFIED DELIVERABLES &bull; PRODUCTION READY:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentProject.deliverables.slice(0, 4).map((del, i) => (
                      <div key={i} className="flex items-start gap-2 text-[11px] text-slate-300">
                        <Check className="w-3.5 h-3.5 text-[#D4972C] flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-white/5 text-slate-200 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link (Clean, balanced champagne button) */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  to={`/projects/${currentProject.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-[0_4px_16px_rgba(201,142,42,0.2)] cursor-pointer transition-all"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-xs text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#D4972C]/40 transition-all cursor-pointer"
                  >
                    <span>Inspect Live</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#E6C875]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
