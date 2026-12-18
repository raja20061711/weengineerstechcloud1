import React from 'react';
import { Sparkles, Terminal } from 'lucide-react';

interface LiquidGlassCardProps {
  year?: string;
  headline?: React.ReactNode;
  description?: string;
  className?: string;
}

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  year = '[ 2026 ]',
  headline = (
    <>
      Engineered by <span className="font-serif italic font-normal text-white">Industry</span> Leaders
    </>
  ),
  description = 'High-velocity software engineering, enterprise cloud architecture, and proprietary AI neural workflows.',
  className = '',
}) => {
  return (
    <div
      className={`relative w-[210px] h-[210px] rounded-2xl p-4 flex flex-col justify-between select-none transition-all duration-500 hover:scale-[1.03] group ${className}`}
      style={{
        background: 'rgba(255, 255, 255, 0.01)',
        backgroundBlendMode: 'luminosity',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 20px 45px -10px rgba(0, 0, 0, 0.85)',
      }}
    >
      {/* ── High-End Gradient Mask Border Frame ── */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none p-[1.4px]"
        style={{
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.03) 100%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* ── Top Row: Tag & Status Dot ── */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[14px] font-mono font-bold tracking-tight text-[#F7C66B]">
          {year}
        </span>
        <div className="w-2 h-2 rounded-full bg-[#E5A93C] shadow-[0_0_10px_#E5A93C] animate-pulse" />
      </div>

      {/* ── Middle: Headline with Instrument Serif Italic ── */}
      <div className="relative z-10 my-auto text-left">
        <h4 className="text-[18px] font-semibold text-white leading-[1.25] tracking-tight">
          {headline}
        </h4>
      </div>

      {/* ── Bottom: Small Description (11px) ── */}
      <div className="relative z-10 text-left pt-2 border-t border-white/5">
        <p className="text-[11px] text-gray-400 font-sans leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>

      {/* Subtle Ambient Hover Glow */}
      <div className="absolute -inset-1 rounded-2xl bg-[#E5A93C]/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
};

export default LiquidGlassCard;

