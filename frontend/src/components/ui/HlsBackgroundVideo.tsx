import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

interface HlsBackgroundVideoProps {
  streamUrl?: string;
  opacity?: number;
}

export const HlsBackgroundVideo: React.FC<HlsBackgroundVideoProps> = ({
  streamUrl = 'https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8',
  opacity = 0.6,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      // enableWorker: false ensures complete stability in sandboxed environments
      hls = new Hls({
        enableWorker: false,
        lowLatencyMode: true,
        backBufferLength: 60,
      });

      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {
          // Autoplay policy fallback: muted video
          video.muted = true;
          video.play().catch(() => {});
        });
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Native Safari HLS support
      video.src = streamUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [streamUrl]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* ── Background Video Layer (60% opacity) ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity }}
      />

      {/* ── Dark Linear Gradient from the Left (#070b0a to transparent) ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b0a] via-[#070b0a]/75 to-transparent z-[1]" />

      {/* ── Bottom-Up Gradient for Impeccable Typography Legibility ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b0a] via-[#070b0a]/60 to-transparent z-[1]" />

      {/* ── Large Horizontal SVG Ellipse Glow (Center-Top Cyan / Dark Green with 25px Gaussian Blur) ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] z-[2] overflow-visible pointer-events-none">
        <svg
          viewBox="0 0 1000 400"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="centralGlow25" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="25" />
            </filter>
            <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7C66B" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#E5A93C" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#070709" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse
            cx="500"
            cy="120"
            rx="460"
            ry="110"
            fill="url(#glowGrad)"
            filter="url(#centralGlow25)"
          />
        </svg>
      </div>

      {/* ── Three Thin Vertical Grid Lines (white/10 opacity at 25%, 50%, 75% marks) ── */}
      <div className="hidden lg:block absolute inset-0 z-[2] pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.08]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.08]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.08]" />
      </div>
    </div>
  );
};

export default HlsBackgroundVideo;

