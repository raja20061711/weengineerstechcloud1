import React from 'react';
import { Link } from 'react-router-dom';

interface LogoBadgeProps {
  variant?: 'navbar' | 'footer' | 'portal' | 'hero' | 'compact';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  linkTo?: string;
  className?: string;
}

export const LogoBadge: React.FC<LogoBadgeProps> = ({
  variant = 'navbar',
  showTagline = true,
  linkTo = '/',
  className = '',
}) => {
  const isCompact = variant === 'compact';
  const isPortal  = variant === 'portal';
  const isHero    = variant === 'hero';

  const logoImg = (
    <div
      className={`relative flex items-center justify-center rounded-2xl overflow-hidden flex-shrink-0 border border-[#F59E0B]/30 bg-[#0B0E17] shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#F59E0B] ${
        isHero ? 'w-11 h-11' : isPortal ? 'w-9 h-9' : isCompact ? 'w-7 h-7' : 'w-9 h-9'
      }`}
    >
      <img
        src="/hero/logo.png"
        onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/LOGO.jpeg'; }}
        alt="WeEngineersTech Official Logo"
        className="w-full h-full object-contain p-0.5"
      />
    </div>
  );

  const textContent = (
    <div className="flex flex-col text-left">
      <div className="flex items-center tracking-tight leading-none text-base md:text-lg">
        <span className="text-white font-extrabold tracking-tight">
          WeEngineers
        </span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FCD34D] via-[#F59E0B] to-[#D97706] font-black ml-0.5">
          Tech
        </span>
      </div>
      {showTagline && (
        <span className="text-[9px] md:text-[10px] tracking-wider uppercase font-semibold mt-0.5 text-[#E5A93C]/80 group-hover:text-[#FCD34D] transition-colors">
          Engineering Ideas • Digital Solutions
        </span>
      )}
    </div>
  );

  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {logoImg}
      {!isCompact && textContent}
    </div>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className="inline-flex items-center group transition-opacity hover:opacity-95">
        {content}
      </Link>
    );
  }

  return content;
};

export default LogoBadge;
