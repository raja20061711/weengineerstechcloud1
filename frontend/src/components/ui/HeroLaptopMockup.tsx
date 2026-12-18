import React from 'react';

export const HeroLaptopMockup: React.FC = () => {
  return (
    <div className="relative w-full max-w-[560px] mx-auto flex items-center justify-center select-none py-6">

      {/* ── Background Golden Ambient Waves & Light Dust ── */}
      <div className="pointer-events-none absolute inset-0 -top-12 -bottom-12 overflow-visible">
        {/* Luminous Gold Radial Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[340px] rounded-full bg-[#E5A93C]/12 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-4 w-[280px] h-[280px] rounded-full bg-[#F7C66B]/15 blur-2xl pointer-events-none" />

        {/* Golden Silk Curved Wave Ribbons (SVG) */}
        <svg
          className="absolute -top-10 -left-10 w-[640px] h-[480px] opacity-75 pointer-events-none"
          viewBox="0 0 640 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="goldRibbon1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BA821E" stopOpacity="0.1" />
              <stop offset="40%" stopColor="#F7C66B" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#E5A93C" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#875D14" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="goldRibbon2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFD680" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#E5A93C" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#875D14" stopOpacity="0" />
            </linearGradient>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Sweeping wave lines */}
          <path
            d="M 20,240 C 120,80 280,40 460,110 C 560,150 620,260 620,380"
            stroke="url(#goldRibbon1)"
            strokeWidth="3.5"
            filter="url(#goldGlow)"
          />
          <path
            d="M 40,260 C 140,110 300,70 480,130 C 570,165 610,270 600,390"
            stroke="url(#goldRibbon2)"
            strokeWidth="1.5"
            strokeDasharray="4 8"
            opacity="0.6"
          />
          <path
            d="M 120,400 C 260,320 380,330 520,210 C 580,160 610,90 600,30"
            stroke="url(#goldRibbon1)"
            strokeWidth="2.5"
            opacity="0.55"
          />
          <path
            d="M 200,430 C 320,380 430,360 550,280 C 610,230 630,170 630,100"
            stroke="#E5A93C"
            strokeWidth="1"
            opacity="0.3"
          />

          {/* Golden Ambient Particle Specks */}
          <circle cx="180" cy="140" r="2.5" fill="#FFD680" opacity="0.8" />
          <circle cx="260" cy="90" r="1.5" fill="#F7C66B" opacity="0.6" />
          <circle cx="490" cy="170" r="2" fill="#FFD680" opacity="0.75" />
          <circle cx="560" cy="240" r="2.5" fill="#E5A93C" opacity="0.7" />
          <circle cx="420" cy="320" r="1.8" fill="#F7C66B" opacity="0.5" />
        </svg>
      </div>

      {/* ── 3D Composition Container ── */}
      <div className="relative z-10 w-full flex flex-col items-center">

        {/* ── Laptop Structure (Sleek Modern Metallic Chassis) ── */}
        <div className="relative w-[340px] sm:w-[440px] md:w-[480px] transition-transform duration-500 hover:scale-[1.01]">

          {/* Screen Lid / Bezel */}
          <div className="relative rounded-t-2xl sm:rounded-t-3xl overflow-hidden p-[8px] sm:p-[10px] bg-gradient-to-b from-[#252833] via-[#14161F] to-[#0A0B10] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(229,169,60,0.15)]">

            {/* Webcam dot */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-black border border-white/20 flex items-center justify-center">
              <div className="w-0.5 h-0.5 rounded-full bg-blue-400 opacity-60" />
            </div>

            {/* Inner Screen Display (16:10 Ratio) */}
            <div className="relative aspect-[16/10] w-full rounded-lg sm:rounded-xl overflow-hidden bg-[#070709] border border-black flex flex-col items-center justify-center text-center p-6 sm:p-8">

              {/* Wallpaper Background — Rich Gold & Obsidian Waves */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[#08090D] via-[#0D0F16] to-[#050608]" />
                {/* Internal silk wave glow */}
                <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-[#E5A93C]/20 blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-[#BA821E]/15 blur-2xl" />

                {/* SVG gold waves inside screen */}
                <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none" viewBox="0 0 400 250" fill="none">
                  <path d="M-20,180 C80,80 200,60 420,160" stroke="#F7C66B" strokeWidth="2.5" />
                  <path d="M-10,200 C90,110 220,90 430,190" stroke="#E5A93C" strokeWidth="1" opacity="0.6" />
                  <path d="M20,240 C160,170 280,180 420,100" stroke="#BA821E" strokeWidth="2" opacity="0.4" />
                </svg>

                {/* Screen Glass Reflection Sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none" />
              </div>

              {/* Centered Brand on Screen */}
              <div className="relative z-10 flex flex-col items-center justify-center space-y-2.5">
                {/* Handshake Golden Logo */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#12141C] to-[#0A0B10] border border-[#E5A93C]/50 shadow-[0_0_25px_rgba(229,169,60,0.35)] p-2 group">
                  <img
                    src="/hero/logo.png"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/LOGO.jpeg'; }}
                    alt="WeEngineersTech Emblem"
                    className="w-full h-full object-contain filter drop-shadow-[0_0_12px_rgba(247,198,107,0.6)]"
                  />
                </div>

                {/* Brand Text */}
                <div className="text-center">
                  <h3 className="text-lg sm:text-2xl font-black tracking-tight leading-none text-white font-heading">
                    WeEngineers<span className="text-[#F7C66B] drop-shadow-[0_0_12px_rgba(247,198,107,0.5)]">Tech</span>
                  </h3>
                  <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#E5A93C]/80 mt-1">
                    Engineering Ideas. Building Digital Solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Laptop Base / Keyboard Hinge Layer */}
          <div className="relative h-3.5 sm:h-4 w-full bg-gradient-to-b from-[#2A2D3A] via-[#1B1D26] to-[#0E1015] rounded-b-md sm:rounded-b-lg border-t border-white/20 shadow-lg px-6 flex items-center justify-between">
            {/* Center notch / thumb indent */}
            <div className="mx-auto w-16 sm:w-20 h-1 rounded-full bg-black/80 border-t border-white/10" />
          </div>

          {/* Laptop Bottom Footing / Lip */}
          <div className="h-1.5 w-[96%] mx-auto bg-gradient-to-b from-[#14151C] to-[#08090C] rounded-b-xl shadow-2xl" />
        </div>

        {/* ── 3D Illuminated Podium / Pedestal ── */}
        <div className="relative -mt-3 w-[360px] sm:w-[460px] md:w-[500px] flex flex-col items-center">
          {/* Top Surface of Podium Disc */}
          <div className="w-full h-7 sm:h-9 rounded-[100%] bg-gradient-to-b from-[#1C1E29] to-[#0A0B10] border border-white/10 shadow-[0_-5px_20px_rgba(0,0,0,0.9)]" />

          {/* Cylindrical Podium Body */}
          <div className="relative w-[96%] h-6 sm:h-8 -mt-3.5 sm:-mt-4.5 bg-gradient-to-b from-[#10121A] via-[#0A0B10] to-[#060709] border-x border-white/5" />

          {/* Radiant Golden Circular Neon Halo Ring at Base */}
          <div className="relative -mt-2 w-[98%] h-7 sm:h-8 rounded-[100%] border-2 border-[#E5A93C] shadow-[0_0_40px_#E5A93C,inset_0_0_20px_rgba(229,169,60,0.5)] bg-gradient-to-b from-transparent to-[#E5A93C]/10 flex items-center justify-center">
            {/* Inner secondary glow ring */}
            <div className="w-[96%] h-[75%] rounded-[100%] border border-[#FFD680]/60 shadow-[0_0_20px_#FFD680]" />
          </div>

          {/* Under-podium Ambient Ground Shadow & Reflection */}
          <div className="w-[85%] h-6 -mt-3 rounded-[100%] bg-[#E5A93C]/20 blur-xl pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default HeroLaptopMockup;

