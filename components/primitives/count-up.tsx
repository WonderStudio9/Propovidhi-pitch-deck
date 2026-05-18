'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

type Format = 'plain' | 'currency-inr-cr' | 'currency-usd' | 'percent' | 'integer';

export function CountUp({
  to,
  from = 0,
  duration = 1.6,
  format = 'plain',
  prefix = '',
  suffix = '',
  className,
}: {
  to: number;
  from?: number;
  duration?: number;
  format?: Format;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [val, setVal] = useState(from);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      // ease-out-expo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setVal(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, from, duration, reduce]);

  const display = formatValue(val, format);
  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`} aria-label={`${prefix}${display}${suffix}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

function formatValue(n: number, format: Format) {
  switch (format) {
    case 'currency-inr-cr':
      return `₹${Math.round(n).toLocaleString('en-IN')} Cr`;
    case 'currency-usd':
      return `$${Math.round(n).toLocaleString('en-US')}`;
    case 'percent':
      return `${n.toFixed(0)}%`;
    case 'integer':
      return Math.round(n).toLocaleString('en-IN');
    case 'plain':
    default:
      return Math.round(n).toString();
  }
}
