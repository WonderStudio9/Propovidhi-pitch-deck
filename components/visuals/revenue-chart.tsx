'use client';

import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';

export function RevenueChart({
  data,
  breakeven,
}: {
  data: readonly number[];
  breakeven: { x: number; label: string };
}) {
  const w = 800;
  const h = 200;
  const padX = 24;
  const padY = 24;
  const max = Math.max(...data);

  const pts = data.map((v, i) => {
    const x = padX + (i / (data.length - 1)) * (w - 2 * padX);
    const y = h - padY - (v / max) * (h - 2 * padY);
    return [x, y] as const;
  });

  const linePath = pts.reduce(
    (acc, [x, y], i) => acc + (i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`),
    '',
  );
  const areaPath = `${linePath} L ${pts[pts.length - 1]?.[0] ?? padX} ${h - padY} L ${pts[0]?.[0] ?? padX} ${h - padY} Z`;

  const beX = padX + breakeven.x * (w - 2 * padX);

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto text-vidhi-gold" preserveAspectRatio="none">
        <defs>
          <linearGradient id="rev-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* baseline */}
        <line x1={padX} y1={h - padY} x2={w - padX} y2={h - padY} stroke="rgba(245,240,232,0.12)" strokeWidth="1" />
        {/* breakeven marker */}
        <motion.line
          x1={beX}
          y1={padY}
          x2={beX}
          y2={h - padY}
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeDasharray="3 3"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.6, ease: easing.out }}
        />
        {/* area */}
        <motion.path
          d={areaPath}
          fill="url(#rev-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6, ease: easing.out }}
        />
        {/* line */}
        <motion.path
          d={linePath}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: easing.out }}
        />
        {/* points */}
        {pts.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={i === pts.length - 1 ? 4 : 2.5}
            fill="currentColor"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.18, ease: easing.out }}
          />
        ))}
        {/* breakeven pulse */}
        <motion.circle
          cx={beX}
          cy={h - padY}
          r="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 1.9, ease: easing.out }}
        />
      </svg>
      <div className="flex justify-between mt-2 font-mono text-[10px] tracking-eyebrow text-parchment-40">
        {['Y1', 'Y2', 'Y3', 'Y4', 'Y5'].map((y) => (
          <span key={y}>{y}</span>
        ))}
      </div>
      <p className="mt-2 font-mono text-[10px] tracking-eyebrow text-vidhi-gold text-center">
        {breakeven.label}
      </p>
    </div>
  );
}
