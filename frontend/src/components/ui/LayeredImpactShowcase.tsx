import React, { useState } from 'react';
import {
  CheckCircle2, Cpu, Award, Clock, Zap, Shield,
  ArrowRight, Sparkles, TrendingUp, Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Pillar {
  id: string;
  icon: React.FC<{ className?: string }>;
  title: string;
  category: string;
  desc: string;
  metric: string;
  statLabel: string;
}

const PILLARS: Pillar[] = [
  {
    id: 'partnership',
    icon: CheckCircle2,
    category: 'ENGAGEMENT',
    title: 'Client-First Partnership',
    desc: 'We invest time understanding your unit economics and user journeys before writing a single line of code.',
    metric: '100%',
    statLabel: 'Direct Engineering Access',
  },
  {
    id: 'rigour',
    icon: Cpu,
    category: 'CODE QUALITY',
    title: 'Engineering Rigour',
    desc: 'Strict TypeScript typing, modular domain boundaries, automated test coverage, and peer review audits.',
    metric: '< 15ms',
    statLabel: 'Optimized Server Overhead',
  },
  {
    id: 'delivery',
    icon: Award,
    category: 'QA ASSURANCE',
    title: 'Delivery Quality',
    desc: 'Every release is tested across edge environments, device viewports, and concurrency spikes before production.',
    metric: '99.9%',
    statLabel: 'Deployment Pass Rate',
  },
  {
    id: 'milestones',
    icon: Clock,
    category: 'TRANSPARENCY',
    title: 'Transparent Milestones',
    desc: 'Clear roadmaps, bi-weekly live staging demos, and candid architectural discussions throughout the project lifecycle.',
    metric: '100%',
    statLabel: 'On-Time Milestone Velocity',
  },
  {
    id: 'scalable',
    icon: Zap,
    category: 'INFRASTRUCTURE',
    title: 'Scalable Architecture',
    desc: 'Systems engineered from day one for seamless auto-scaling, horizontal microservices, and high-concurrency workloads.',
    metric: '10x',
    statLabel: 'Headroom Traffic Multiplier',
  },
  {
    id: 'support',
    icon: Shield,
    category: 'CONTINUITY',
    title: 'Post-Launch Support',
    desc: 'Dedicated enterprise maintenance, proactive security scanning, rapid bug resolution, and continuous technical advisory.',
    metric: '24/7',
    statLabel: 'Operational Health Oversight',
  },
];

export const LayeredImpactShowcase: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
        {PILLARS.map((p) => {
          const Icon = p.icon;
          const isHovered = hoveredCard === p.id;

          return (
            <div
              key={p.id}
              onMouseEnter={() => setHoveredCard(p.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative rounded-3xl p-7 border border-white/10 transition-all duration-500 preserve-3d cursor-pointer layer-card-3d"
              style={{
                background: isHovered
                  ? 'linear-gradient(135deg, rgba(20, 24, 36, 0.95) 0%, rgba(10, 12, 18, 0.95) 100%)'
                  : 'rgba(14, 16, 23, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
            >
              {/* Layer 1: Ambient Bottom Aura */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#E5A93C]/15 via-transparent to-[#F7C66B]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

              {/* Layer 2: 3D Floating Icon & Metric */}
              <div className="flex items-center justify-between mb-6 layer-content-1">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-[#E5A93C]/40 group-hover:border-[#FFD680] group-hover:bg-[#E5A93C]/10 text-[#F7C66B] flex items-center justify-center transition-all duration-300 layer-badge-3d shadow-md">
                  <Icon className="w-6 h-6 transition-transform group-hover:scale-110 drop-shadow-[0_0_8px_rgba(247,198,107,0.6)]" />
                </div>

                <div className="text-right">
                  <span className="block text-lg font-black font-mono text-[#F7C66B] drop-shadow-[0_0_10px_rgba(247,198,107,0.5)]">
                    {p.metric}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-jakarta">
                    {p.statLabel}
                  </span>
                </div>
              </div>

              {/* Layer 3: Category & Title with 3D Depth */}
              <div className="space-y-1.5 mb-3 layer-content-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E5A93C] font-jakarta">
                  {p.category}
                </span>
                <h3 className="text-lg font-black text-white font-heading group-hover:text-[#F7C66B] transition-colors">
                  {p.title}
                </h3>
              </div>

              {/* Layer 4: Description */}
              <p className="text-xs text-gray-300 leading-relaxed font-sans layer-content-1">
                {p.desc}
              </p>

              {/* Layer 5: Bottom Interactive Glow Bar */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-gray-400 group-hover:text-[#F7C66B] transition-colors">
                <span className="inline-flex items-center gap-1">
                  Architecture Rigour <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="w-2 h-2 rounded-full bg-[#E5A93C] opacity-0 group-hover:opacity-100 animate-ping" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Conversion Card */}
      <div className="mt-8 rounded-3xl bg-gradient-to-r from-[#1C170A] via-[#12141F] to-[#0A0D15] border border-[#E5A93C]/40 p-8 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-12 -right-12 w-64 h-64 rounded-full bg-[#E5A93C]/10 blur-3xl" />
        <div className="space-y-1 text-center md:text-left relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5A93C]/10 text-[#F7C66B] text-[10px] font-bold uppercase tracking-widest border border-[#E5A93C]/30 mb-1">
            <Sparkles className="w-3 h-3" /> Ready to Build Something Exceptional?
          </span>
          <h3 className="text-xl sm:text-2xl font-black font-heading text-white">
            Transform Your Vision Into Scalable Software.
          </h3>
          <p className="text-xs text-gray-300 max-w-xl leading-relaxed">
            Submit your technical brief and receive an architectural roadmap, engineering timeline, and clear milestone scope within 24 hours.
          </p>
        </div>

        <div className="flex-shrink-0 relative z-10">
          <Link
            to="/contact"
            className="btn-gold-solid text-xs py-3.5 px-7 shadow-[0_0_25px_rgba(229,169,60,0.4)]"
          >
            Get in Touch <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LayeredImpactShowcase;

