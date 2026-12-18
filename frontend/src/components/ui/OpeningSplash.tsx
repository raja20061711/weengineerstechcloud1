import React, { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const OpeningSplash: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // 1. Slow, elegant logo breathe/pulse for ~2.2 seconds
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 2200);

    // 2. Smooth transition into website and show executive welcome
    const exitTimer = setTimeout(() => {
      setVisible(false);
      setShowWelcome(true);
    }, 2600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  // Auto-dismiss welcome card after 4.5 seconds
  useEffect(() => {
    if (showWelcome) {
      const dismissTimer = setTimeout(() => {
        setShowWelcome(false);
      }, 4500);
      return () => clearTimeout(dismissTimer);
    }
  }, [showWelcome]);

  const handleSkip = () => {
    setFadingOut(true);
    setTimeout(() => {
      setVisible(false);
      setShowWelcome(true);
    }, 300);
  };

  return (
    <>
      {/* ── Simple, Elegant, Executive Opening Splash ── */}
      {visible && (
        <div
          onClick={handleSkip}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080C] select-none transition-all duration-500 cursor-pointer overflow-hidden ${
            fadingOut ? 'opacity-0 scale-102 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          {/* Soft Centered Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#D4972C]/10 blur-[130px] pointer-events-none animate-pulse" />

          {/* Centered Logo with Gentle Breathing Pulse (2-3s Slow Blink) */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#0D111E] p-2 border border-[#D4972C]/40 shadow-[0_0_40px_rgba(212,151,44,0.3)] flex items-center justify-center animate-[pulse_2.2s_ease-in-out_infinite] transition-transform duration-700">
              <img
                src="/LOGO.jpeg"
                alt="WeEngineersTech Logo"
                className="w-full h-full object-cover rounded-2xl"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            {/* Clean Minimal Company Title */}
            <div className="text-center mt-6 space-y-1">
              <h1 className="text-xl sm:text-2xl font-black tracking-[0.2em] text-white font-sans uppercase">
                WEENGINEERSTECH
              </h1>
              <p className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-[#E6C875] uppercase font-bold">
                TECHNOLOGY &bull; DESIGN &bull; DEVELOPMENT
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── Ultra-Professional Executive Welcome Toast ── */}
      {showWelcome && (
        <aside
          aria-label="Welcome Announcement"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-500 max-w-[92vw] pointer-events-auto"
        >
          <div className="px-6 py-3 rounded-full bg-[#0E1324]/95 border border-[#D4972C]/50 text-white shadow-[0_15px_40px_rgba(0,0,0,0.85)] backdrop-blur-2xl flex items-center gap-3.5 group hover:border-[#D4972C] transition-colors">
            <div className="w-7 h-7 rounded-full bg-[#D4972C]/20 border border-[#D4972C]/40 flex items-center justify-center text-[#E6C875] flex-shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-[#E6C875]" />
            </div>
            <div className="flex flex-col text-left font-sans pr-1">
              <span className="text-xs sm:text-sm font-black text-white leading-tight">
                Welcome to <span className="text-[#E6C875]">WeEngineersTech</span>
              </span>
              <span className="text-[10px] font-mono text-slate-300 leading-tight mt-0.5">
                Enterprise Digital Architecture &bull; Official Portal
              </span>
            </div>
            <button
              onClick={() => setShowWelcome(false)}
              className="text-slate-400 hover:text-white text-xs ml-1 font-mono cursor-pointer"
              aria-label="Close"
            >
              &times;
            </button>
          </div>
        </aside>
      )}
    </>
  );
};

export default OpeningSplash;
