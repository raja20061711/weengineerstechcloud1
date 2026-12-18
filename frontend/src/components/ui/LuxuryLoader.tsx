import React from 'react';

interface LuxuryLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

export const LuxuryLoader: React.FC<LuxuryLoaderProps> = ({
  size = 'md',
  text,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2.5',
    lg: 'w-14 h-14 border-3',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-3 select-none ${className}`}>
      <div className="relative flex items-center justify-center">
        {/* Outer glowing orbital ring */}
        <div
          className={`${sizeClasses[size]} rounded-full border-transparent border-t-[#D4972C] border-r-[#E6C875] animate-spin`}
          style={{ animationDuration: '0.85s' }}
        />
        {/* Secondary inner ring with reverse spin */}
        {size !== 'sm' && (
          <div
            className={`absolute ${
              size === 'lg' ? 'w-8 h-8 border-2' : 'w-4 h-4 border-1.5'
            } rounded-full border-transparent border-b-cyan-400 border-l-teal-300 animate-spin`}
            style={{ animationDirection: 'reverse', animationDuration: '1.2s' }}
          />
        )}
        {/* Center glowing dot */}
        <div
          className={`${
            size === 'lg' ? 'w-2.5 h-2.5' : size === 'md' ? 'w-1.5 h-1.5' : 'w-1 h-1'
          } rounded-full bg-[#E6C875] shadow-[0_0_10px_#E6C875] animate-pulse`}
        />
      </div>

      {text && (
        <p className="text-xs font-mono font-medium text-slate-400 tracking-wider flex items-center gap-1.5">
          <span>{text}</span>
          <span className="flex gap-0.5">
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce" />
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.15s]" />
            <span className="w-1 h-1 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.3s]" />
          </span>
        </p>
      )}
    </div>
  );
};

export default LuxuryLoader;

