import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Official WeEngineersTech WhatsApp contact URL
  const whatsappUrl =
    'https://wa.me/919944648797?text=Hello%20WeEngineersTech%2C%20I%20would%20like%20to%20discuss%20an%20engineering%20project%20enquiry.';

  return (
    <>
      {/* ── Scroll To Top Button ── */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top of page"
          className="fixed bottom-24 left-6 z-40 w-10 h-10 rounded-full bg-[#0E1322]/95 hover:bg-[#151C30] border border-white/10 hover:border-[#D4972C]/40 text-slate-300 hover:text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group animate-in fade-in"
        >
          <ArrowUp className="w-4 h-4 text-slate-300 group-hover:text-[#E6C875] transition-colors" />
        </button>
      )}

      {/* ── Official Floating WhatsApp Button (Bottom-Left) ── */}
      <div
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center select-none font-sans"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with WeEngineersTech on WhatsApp"
          className="relative group flex items-center gap-3 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0C1220]/95 via-[#0E1726]/95 to-[#0A0F1A]/95 border border-[#25D366]/40 hover:border-[#25D366] shadow-[0_0_25px_rgba(37,211,102,0.35)] hover:shadow-[0_0_35px_rgba(37,211,102,0.55)] transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-xl"
        >
          {/* Pulsing Ripple Effect */}
          <span className="absolute -inset-1 rounded-full bg-[#25D366]/20 animate-ping pointer-events-none opacity-75" />

          {/* WhatsApp Emerald Icon */}
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#1EBE5D] to-[#25D366] text-white flex items-center justify-center shadow-[0_0_15px_rgba(37,211,102,0.6)] flex-shrink-0 group-hover:rotate-12 transition-transform">
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.414z" />
            </svg>
          </div>

          {/* Text Labels */}
          <div className="flex flex-col text-left pr-1">
            <span className="text-xs font-bold text-white group-hover:text-[#25D366] transition-colors leading-tight flex items-center gap-1.5">
              WhatsApp
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
            </span>
            <span className="text-[10px] font-mono text-slate-300 leading-tight">
              Direct Engineering Consultation
            </span>
          </div>
        </a>
      </div>
    </>
  );
};

export default WhatsAppButton;
