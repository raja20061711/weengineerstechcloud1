import React from 'react';
import { AnimatedCounter } from './AnimatedCounter';
import { Users, Award, Briefcase, UserCheck } from 'lucide-react';

interface EnterpriseStatsBarProps {
  yearsExp?: number;
  expertsCount?: number;
  projectsDelivered?: number;
  clientSatisfaction?: number;
}

export const EnterpriseStatsBar: React.FC<EnterpriseStatsBarProps> = ({
  yearsExp = 1,
  expertsCount = 15,
  projectsDelivered = 5,
  clientSatisfaction = 95,
}) => {
  return (
    <section className="py-8 md:py-12 relative z-20 bg-[#07080C] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow matching reference photo */}
        <div className="text-center mb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E6C875] font-mono">
            TRUSTED BY STARTUPS, SMES &amp; ENTERPRISES
          </p>
        </div>

        {/* Clean Rounded Stats Card Container */}
        <div className="rounded-3xl p-5 sm:p-7 md:p-8 bg-[#0E1322]/95 border border-[#D4972C]/20 shadow-[0_20px_50px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(212,151,44,0.1)] backdrop-blur-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/10">

            {/* Stat 1: Years Experience */}
            <div className="flex items-center gap-4 lg:px-6 first:lg:pl-2">
              <div className="w-12 h-12 rounded-2xl bg-[#EC4899]/10 border border-[#EC4899]/30 text-[#F43F5E] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(236,72,153,0.15)]">
                <Users className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none font-sans">
                  <AnimatedCounter target={yearsExp} suffix="+" />
                </h3>
                <p className="text-[11px] font-bold text-slate-300 tracking-wider uppercase mt-1.5 font-sans leading-tight">
                  Years of<br className="hidden sm:inline" /> Experience
                </p>
              </div>
            </div>

            {/* Stat 2: Expert Professionals */}
            <div className="flex items-center gap-4 pt-5 lg:pt-0 lg:px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#FB7185] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(244,63,94,0.15)]">
                <UserCheck className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none font-sans">
                  <AnimatedCounter target={expertsCount} suffix="+" />
                </h3>
                <p className="text-[11px] font-bold text-slate-300 tracking-wider uppercase mt-1.5 font-sans leading-tight">
                  Expert<br className="hidden sm:inline" /> Professionals
                </p>
              </div>
            </div>

            {/* Stat 3: Projects Delivered */}
            <div className="flex items-center gap-4 pt-5 lg:pt-0 lg:px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#60A5FA] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
                <Briefcase className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none font-sans">
                  <AnimatedCounter target={projectsDelivered} suffix="+" />
                </h3>
                <p className="text-[11px] font-bold text-slate-300 tracking-wider uppercase mt-1.5 font-sans leading-tight">
                  Projects<br className="hidden sm:inline" /> Delivered
                </p>
              </div>
            </div>

            {/* Stat 4: Client Satisfaction */}
            <div className="flex items-center gap-4 pt-5 lg:pt-0 lg:px-6 last:lg:pr-2">
              <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[#FCD34D] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                <Award className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none font-sans">
                  <AnimatedCounter target={clientSatisfaction} suffix="%" />
                </h3>
                <p className="text-[11px] font-bold text-slate-300 tracking-wider uppercase mt-1.5 font-sans leading-tight">
                  Client<br className="hidden sm:inline" /> Satisfaction
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
