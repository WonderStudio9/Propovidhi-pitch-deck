'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Renders a number that "scrambles" through digits before settling on the target.
// Plain text by default; pass `prefix`/`suffix` for currency etc.
export function KineticNumber({
  to,
  prefix = '',
  suffix = '',
  duration = 2.2,
  className,
}: {
  to: string; // e.g. "1,032"
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(() => scramble(to));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const settle = Math.floor(t * to.length);
      const next = to
        .split('')
        .map((ch, i) => {
          if (i < settle) return ch;
          if (/[0-9]/.test(ch)) return String(Math.floor(Math.random() * 10));
          return ch;
        })
        .join('');
      setDisplay(next);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} aria-label={`${prefix}${to}${suffix}`} className={`tabular-nums ${className ?? ''}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function scramble(s: string) {
  return s
    .split('')
    .map((c) => (/[0-9]/.test(c) ? '0' : c))
    .join('');
}
