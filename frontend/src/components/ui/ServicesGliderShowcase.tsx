import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export interface ServiceItemData {
  title: string;
  slug: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  image?: string;
}

interface ServicesGliderShowcaseProps {
  services: ServiceItemData[];
}

export const ServicesGliderShowcase: React.FC<ServicesGliderShowcaseProps> = ({ services }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const didDragRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);

  // Two identical sets enable a seamless 50% wrap-around infinite loop
  const streamServices = [...services, ...services];

  useEffect(() => {
    const container = scrollContainerRef.current;
    const track = trackRef.current;
    if (!container || !track || services.length === 0) return;

    let rafId = 0;
    let lastTime = performance.now();
    const normalSpeedPxPerSec = 92;
    const hoverSpeedPxPerSec = 32;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (!isDraggingRef.current) {
          const speed = isPausedRef.current ? hoverSpeedPxPerSec : normalSpeedPxPerSec;
          posRef.current += speed * dt;
        }

        // Smoothly apply any manual arrow nudge
        if (Math.abs(targetOffsetRef.current) > 0.5) {
          const step = targetOffsetRef.current * Math.min(1, dt * 10);
          posRef.current += step;
          targetOffsetRef.current -= step;
        } else if (targetOffsetRef.current !== 0) {
          posRef.current += targetOffsetRef.current;
          targetOffsetRef.current = 0;
        }

        // Seamless wrap-around across the duplicated track boundary
        if (posRef.current >= halfWidth) {
          posRef.current -= halfWidth;
        } else if (posRef.current < 0) {
          posRef.current += halfWidth;
        }

        if (!isDraggingRef.current) {
          container.scrollLeft = posRef.current;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [services.length]);

  const slideLeft = () => {
    targetOffsetRef.current -= 344;
  };

  const slideRight = () => {
    targetOffsetRef.current += 344;
  };

  const handleMouseEnter = () => {
    isPausedRef.current = true;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
    isDraggingRef.current = false;
    setIsHovered(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = container.scrollLeft;
    posRef.current = container.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    const track = trackRef.current;
    if (!isDraggingRef.current || !container || !track) return;

    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      didDragRef.current = true;
    }

    const halfWidth = track.scrollWidth / 2;
    let nextPos = dragStartScrollRef.current - dx;
    if (halfWidth > 0) {
      while (nextPos >= halfWidth) nextPos -= halfWidth;
      while (nextPos < 0) nextPos += halfWidth;
    }
    container.scrollLeft = nextPos;
    posRef.current = nextPos;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className="relative w-full py-2 select-none font-sans"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Ambient Central Gold Aura ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-gradient-to-r from-[#D4972C]/10 via-[#E6C875]/6 to-transparent blur-[140px] pointer-events-none rounded-full" />

      {/* ── Edge Soft Gradient Masks ── */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#0B0F19] to-transparent z-20" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#0B0F19] to-transparent z-20" />

      {/* ── Smooth Continuous Horizontal Glider Track ── */}
      <div
        ref={scrollContainerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex overflow-x-hidden py-4 cursor-grab active:cursor-grabbing"
      >
        <div ref={trackRef} className="flex w-max gap-6 px-6">
          {streamServices.map((svc, idx) => {
            const serviceIndex = (idx % services.length) + 1;
            const Icon = svc.icon;

            return (
              <Link
                key={`${svc.slug}-${idx}`}
                to={`/services/${svc.slug}`}
                onClick={(e) => {
                  if (didDragRef.current) {
                    e.preventDefault();
                  }
                }}
                draggable={false}
                className="group relative flex-shrink-0 w-[300px] sm:w-[320px] h-[360px] rounded-3xl bg-gradient-to-b from-[#11141E] via-[#0D1019] to-[#080A10] border border-[#D4972C]/20 hover:border-[#D4972C]/70 shadow-[0_18px_40px_rgba(0,0,0,0.75)] hover:shadow-[0_22px_48px_rgba(212,151,44,0.2)] transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                {/* Top 3D Artwork Stage */}
                <div className="relative h-[168px] w-full overflow-hidden bg-[#090B10]">
                  {svc.image ? (
                    <img
                      src={svc.image}
                      alt={svc.title}
                      draggable={false}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#141926] to-[#090B10]">
                      <Icon className="w-12 h-12 text-[#E6C875]/70" />
                    </div>
                  )}

                  {/* Bottom gradient fade blending artwork into dark card body */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1019] via-transparent to-black/25 pointer-events-none" />

                  {/* Serial Badge */}
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-[#E6C875] bg-black/65 border border-[#D4972C]/30 backdrop-blur-md">
                    #{String(serviceIndex).padStart(2, '0')}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 pt-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[#15120B] border border-[#D4972C]/45 text-[#E6C875] group-hover:bg-[#D4972C] group-hover:text-black flex items-center justify-center transition-all duration-300 flex-shrink-0 shadow-[0_0_15px_rgba(212,151,44,0.2)]">
                        <Icon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <h3 className="text-[15px] font-extrabold text-white group-hover:text-[#E6C875] transition-colors font-sans tracking-tight line-clamp-1">
                        {svc.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-400 group-hover:text-slate-200 line-clamp-3 leading-relaxed font-sans transition-colors">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs font-bold text-[#E6C875]">
                    <span className="group-hover:underline">Explore Architecture</span>
                    <span className="w-7 h-7 rounded-full border border-[#D4972C]/45 flex items-center justify-center group-hover:bg-[#D4972C] group-hover:text-black transition-all duration-300">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServicesGliderShowcase;
