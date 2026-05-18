'use client';

import type { ReactNode } from 'react';

export function Marquee({
  children,
  speed = 40,
  className,
}: {
  children: ReactNode;
  speed?: number; // seconds per loop
  className?: string;
}) {
  return (
    <div className={`marquee-root ${className ?? ''}`} aria-hidden>
      <div
        className="marquee-track"
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="marquee-content">{children}</div>
        <div className="marquee-content" aria-hidden>
          {children}
        </div>
      </div>
      <style jsx>{`
        .marquee-root {
          overflow: hidden;
          width: 100%;
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 8%,
            black 92%,
            transparent 100%
          );
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        .marquee-content {
          display: flex;
          align-items: center;
          gap: 4rem;
          padding-right: 4rem;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
