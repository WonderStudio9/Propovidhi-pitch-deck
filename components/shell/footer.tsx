'use client';

import { useEffect, useState } from 'react';
import { sections, deck } from '@/content/deck';

export function Footer() {
  const [idx, setIdx] = useState(0);
  const [hideOnCold, setHideOnCold] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const viewportMid = window.scrollY + window.innerHeight / 3;
      let bestIdx = 0;
      let bestDist = Infinity;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const dist = Math.abs(el.offsetTop - viewportMid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setIdx(bestIdx);
      setHideOnCold(window.scrollY < window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer
      className={`fixed bottom-0 inset-x-0 z-30 transition-opacity duration-500 ${
        hideOnCold ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="mx-auto max-w-deck px-6 lg:px-12 py-5 flex items-center justify-between text-xs tracking-eyebrow font-mono text-parchment-40">
        <span className="text-vidhi-gold">{deck.meta.wordmark}</span>
        <span className="tabular-nums">
          {String(idx + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
        </span>
        <span>Confidential · 2026</span>
      </div>
    </footer>
  );
}
