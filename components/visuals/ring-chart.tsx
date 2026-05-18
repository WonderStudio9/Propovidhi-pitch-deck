'use client';

import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';

type Slice = { label: string; pct: number };

export function RingChart({ data }: { data: readonly Slice[] }) {
  const size = 320;
  const cx = size / 2;
  const cy = size / 2;
  const r = 110;
  const strokeW = 28;
  const C = 2 * Math.PI * r;

  let acc = 0;

  return (
    <div className="relative w-full max-w-[360px] mx-auto aspect-square">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(245,240,232,0.08)"
          strokeWidth={strokeW}
        />
        {data.map((slice, i) => {
          const dashLen = (slice.pct / 100) * C;
          const dashOffset = (acc / 100) * C;
          acc += slice.pct;
          const tone = i === 0 ? '#C5A44E' : i === 1 ? '#9C8240' : i === 2 ? '#6F5C2F' : '#3F351F';
          return (
            <motion.circle
              key={slice.label}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={tone}
              strokeWidth={strokeW}
              strokeDasharray={`${dashLen} ${C}`}
              strokeDashoffset={-dashOffset}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.3 + i * 0.18,
                ease: easing.out,
              }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-[10px] tracking-eyebrow text-parchment-40">USE OF FUNDS</p>
          <p className="text-display text-3xl text-vidhi-gold mt-1">₹20 Cr</p>
        </div>
      </div>
      <ul className="mt-6 space-y-2">
        {data.map((slice, i) => {
          const tone = i === 0 ? 'bg-vidhi-gold' : i === 1 ? 'bg-vidhi-gold-lo' : i === 2 ? 'bg-[#6F5C2F]' : 'bg-[#3F351F]';
          return (
            <li key={slice.label} className="flex items-center justify-between text-sm text-parchment-80">
              <div className="flex items-center gap-3">
                <span className={`h-2 w-2 ${tone}`} />
                <span>{slice.label}</span>
              </div>
              <span className="font-mono tabular-nums text-parchment-100">{slice.pct}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
