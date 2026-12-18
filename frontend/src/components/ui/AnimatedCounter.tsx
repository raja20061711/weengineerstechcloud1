import React, { useEffect, useState, useRef } from 'react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  prefix = '',
  duration = 1700,
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isRolling, setIsRolling] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let rafId = 0;
    let startTime: number | null = null;
    let lastTick = 0;
    setIsRolling(true);

    // Cycle rapidly through varied multi-digit numbers, decelerating before locking on target
    const rollRangeMax = Math.max(99, target * 2);

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      if (progress < 0.84) {
        // Tick faster early, slower as it approaches lock-in
        const tickInterval = 28 + progress * 55;
        if (timestamp - lastTick >= tickInterval) {
          lastTick = timestamp;
          const scrambled = Math.floor(Math.random() * (rollRangeMax - 1)) + 1;
          setDisplayValue(scrambled);
        }
      } else if (progress < 1) {
        // Smooth final approach toward exact target
        const subProgress = (progress - 0.84) / 0.16;
        const approach = Math.round(target + (1 - subProgress) * Math.max(2, Math.round(target * 0.35)));
        setDisplayValue(approach);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
        setIsRolling(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, target, duration]);

  return (
    <span
      ref={countRef}
      className={`tabular-nums inline-block transition-all duration-300 ${
        isRolling ? 'text-[#E6C875] blur-[0.3px]' : 'blur-0'
      }`}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};
