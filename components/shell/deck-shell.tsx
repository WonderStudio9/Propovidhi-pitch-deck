'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { sections } from '@/content/deck';
import { ProgressRail } from './progress-rail';
import { Footer } from './footer';
import { SectionNav } from './section-nav';

export function DeckShell({ children }: { children: ReactNode }) {
  const [presenter, setPresenter] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // GSAP ScrollTrigger integration (lazy load to keep initial bundle lighter)
    let cleanupGsap: (() => void) | undefined;
    (async () => {
      try {
        const gsapModule = await import('gsap');
        const stModule = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const onScroll = () => ScrollTrigger.update();
        lenis.on('scroll', onScroll);
        cleanupGsap = () => {
          lenis.off('scroll', onScroll);
          ScrollTrigger.getAll().forEach((t) => t.kill());
        };
      } catch {
        /* gsap not yet installed during typecheck */
      }
    })();

    return () => {
      cancelAnimationFrame(rafId);
      cleanupGsap?.();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

      const idx = currentSectionIndex();
      if (['ArrowDown', 'j', ' '].includes(e.key) && !e.shiftKey) {
        e.preventDefault();
        const next = sections[Math.min(idx + 1, sections.length - 1)];
        if (next) scrollToSection(next.id);
      } else if (['ArrowUp', 'k'].includes(e.key) || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        const prev = sections[Math.max(idx - 1, 0)];
        if (prev) scrollToSection(prev.id);
      } else if (e.key === 't' || e.key === 'T') {
        setTocOpen((v) => !v);
      } else if (e.key === 'p' || e.key === 'P') {
        setPresenter((v) => !v);
      } else if (e.key === 'Escape') {
        setTocOpen(false);
        setPresenter(false);
      } else if (e.key === 'Home') {
        const first = sections[0];
        if (first) scrollToSection(first.id);
      } else if (e.key === 'End') {
        const last = sections[sections.length - 1];
        if (last) scrollToSection(last.id);
      } else if (/^[1-9]$/.test(e.key)) {
        const target = sections[parseInt(e.key, 10) - 1];
        if (target) scrollToSection(target.id);
      } else if (e.key === '0') {
        const target = sections[9];
        if (target) scrollToSection(target.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className={presenter ? 'presenter-mode' : ''}>
      {!presenter && <ProgressRail onJump={scrollToSection} />}
      <SectionNav
        open={tocOpen}
        onClose={() => setTocOpen(false)}
        onJump={(id) => {
          setTocOpen(false);
          scrollToSection(id);
        }}
      />
      {children}
      {!presenter && <Footer />}
      {presenter && <PresenterCounter />}
    </main>
  );
}

function PresenterCounter() {
  const [idx, setIdx] = useState(1);
  useEffect(() => {
    const onScroll = () => setIdx(currentSectionIndex() + 1);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-6 right-6 z-50 font-mono text-xs tracking-eyebrow text-parchment-40 tabular-nums">
      {String(idx).padStart(2, '0')} / {sections.length}
    </div>
  );
}

function currentSectionIndex() {
  if (typeof window === 'undefined') return 0;
  const viewportMid = window.scrollY + window.innerHeight / 3;
  let bestIdx = 0;
  let bestDist = Infinity;
  sections.forEach((s, i) => {
    const el = document.getElementById(s.id);
    if (!el) return;
    const top = el.offsetTop;
    const dist = Math.abs(top - viewportMid);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  });
  return bestIdx;
}
