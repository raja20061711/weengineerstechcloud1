import React from 'react';
import { Code, Cpu, Cloud, Smartphone, Shield } from 'lucide-react';

export const HeroLaptop3D: React.FC = () => {
  return (
    <div className="relative w-full max-w-[520px] mx-auto flex items-center justify-center select-none py-8">
      {/* Ambient Cyber-Gold Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-visible">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full bg-[#D4972C]/12 blur-[110px]" />
        <div className="absolute top-1/4 right-6 w-[220px] h-[220px] rounded-full bg-[#E6C875]/8 blur-[90px]" />
      </div>

      {/* Subtle Floating Engineering Capability Nodes */}
      <div className="hidden sm:flex absolute top-6 left-4 z-20 animate-float-slow">
        <div className="w-11 h-11 rounded-2xl bg-[#0B0F19]/90 border border-[#D4972C]/30 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-xl flex items-center justify-center text-[#E6C875]">
          <Code className="w-5 h-5" />
        </div>
      </div>

      <div className="hidden sm:flex absolute top-28 -left-2 z-20 animate-float-delayed">
        <div className="w-10 h-10 rounded-2xl bg-[#0B0F19]/90 border border-[#D4972C]/30 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-xl flex items-center justify-center text-[#E6C875]">
          <Cpu className="w-4 h-4" />
        </div>
      </div>

      <div className="hidden sm:flex absolute top-8 right-4 z-20 animate-float-slow">
        <div className="w-11 h-11 rounded-2xl bg-[#0B0F19]/90 border border-[#D4972C]/30 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-xl flex items-center justify-center text-[#E6C875]">
          <Cloud className="w-5 h-5" />
        </div>
      </div>

      <div className="hidden sm:flex absolute top-32 -right-2 z-20 animate-float-delayed">
        <div className="w-10 h-10 rounded-2xl bg-[#0B0F19]/90 border border-[#D4972C]/30 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-xl flex items-center justify-center text-[#E6C875]">
          <Smartphone className="w-4 h-4" />
        </div>
      </div>

      <div className="hidden sm:flex absolute bottom-16 right-8 z-20 animate-float-slow">
        <div className="w-10 h-10 rounded-2xl bg-[#0B0F19]/90 border border-[#D4972C]/30 shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-xl flex items-center justify-center text-[#E6C875]">
          <Shield className="w-4 h-4" />
        </div>
      </div>

      {/* Central Clean Emblem Pedestal */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="relative w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] flex items-center justify-center depth-float">
          {/* Outer Orbital Golden Ring */}
          <img
            src="/hero/ring.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-contain opacity-75 animate-spin-slow pointer-events-none drop-shadow-[0_0_24px_rgba(212,151,44,0.35)]"
          />

          {/* Inner Glass Crest */}
          <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-[#141928]/95 via-[#0B0F19]/95 to-[#06080E]/95 border border-[#D4972C]/45 shadow-[0_24px_60px_rgba(0,0,0,0.9),0_0_50px_rgba(212,151,44,0.18),inset_0_1px_1px_rgba(255,255,255,0.14)] backdrop-blur-2xl flex flex-col items-center justify-center p-6">
            <img
              src="/hero/logo.png"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/LOGO.jpeg';
              }}
              alt="WeEngineersTech Official Emblem"
              className="w-24 h-24 sm:w-32 sm:h-32 object-contain drop-shadow-[0_0_18px_rgba(230,200,117,0.45)]"
            />
            <span className="mt-2 text-xs sm:text-sm font-extrabold tracking-tight text-white">
              WeEngineers<span className="text-[#E6C875]">Tech</span>
            </span>
          </div>
        </div>

        {/* Minimalist Golden Plinth Glow */}
        <div className="relative -mt-3 w-[260px] sm:w-[320px] flex flex-col items-center pointer-events-none">
          <div className="w-full h-5 rounded-[100%] border border-[#D4972C]/25 bg-gradient-to-b from-[#D4972C]/10 to-transparent shadow-[0_0_24px_rgba(212,151,44,0.18)]" />
          <div className="w-[78%] h-5 -mt-2 rounded-[100%] bg-[#D4972C]/12 blur-xl" />
        </div>
      </div>
    </div>
  );
};

export default HeroLaptop3D;
