'use client';

import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';

// Layout strategy: a fixed-width 360×360 container.
// The spinning ring is a 240px circle in the center.
// The 4 node labels sit at the cardinal edges of the CONTAINER (not the ring),
// so they can never bleed into a sibling flywheel.
export function FlywheelOrbit({
  name,
  nodes,
  delay = 0,
}: {
  name: string;
  nodes: readonly string[];
  delay?: number;
}) {
  const box = 360;
  const ringSize = 240;
  const cx = box / 2;
  const cy = box / 2;
  const r = ringSize / 2;
  const id = name.replace(/\s/g, '');

  // Cardinal positions inside the 360-box (top, right, bottom, left).
  const labelPositions = [
    { style: { top: 0, left: '50%', transform: 'translateX(-50%)' }, align: 'center' as const },
    { style: { right: 0, top: '50%', transform: 'translateY(-50%)' }, align: 'right' as const },
    { style: { bottom: 0, left: '50%', transform: 'translateX(-50%)' }, align: 'center' as const },
    { style: { left: 0, top: '50%', transform: 'translateY(-50%)' }, align: 'left' as const },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease: easing.out, delay }}
      className="relative mx-auto"
      style={{ width: box, height: box, maxWidth: '100%' }}
    >
      {/* Spinning ring, centered */}
      <div
        className="absolute"
        style={{
          width: ringSize,
          height: ringSize,
          left: (box - ringSize) / 2,
          top: (box - ringSize) / 2,
        }}
      >
        <motion.svg
          viewBox={`0 0 ${box} ${box}`}
          width={ringSize}
          height={ringSize}
          className="text-vidhi-gold absolute inset-0"
          style={{ width: ringSize, height: ringSize, transformOrigin: '50% 50%' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
        >
          <defs>
            <marker
              id={`arrow-${id}`}
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
          </defs>
          {/* Outer ring */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          {/* 4 arcs with arrows */}
          {[0, 1, 2, 3].map((i) => {
            const startAngle = (i * 90 + 6) * (Math.PI / 180);
            const endAngle = ((i + 1) * 90 - 6) * (Math.PI / 180);
            const x1 = cx + r * Math.cos(startAngle);
            const y1 = cy + r * Math.sin(startAngle);
            const x2 = cx + r * Math.cos(endAngle);
            const y2 = cy + r * Math.sin(endAngle);
            return (
              <motion.path
                key={i}
                d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                markerEnd={`url(#arrow-${id})`}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: delay + 0.2 + i * 0.15,
                  ease: easing.out,
                }}
              />
            );
          })}
        </motion.svg>
      </div>

      {/* Center label (does not rotate) */}
      <div
        className="absolute pointer-events-none flex items-center justify-center"
        style={{
          width: ringSize - 40,
          height: ringSize - 40,
          left: (box - ringSize) / 2 + 20,
          top: (box - ringSize) / 2 + 20,
        }}
      >
        <p className="text-display text-xl md:text-2xl text-parchment-100 text-center leading-tight">
          {name}
        </p>
      </div>

      {/* 4 node labels, anchored at cardinal edges of the container */}
      {nodes.map((label, i) => {
        const pos = labelPositions[i % 4]!;
        const alignClass =
          pos.align === 'left'
            ? 'text-left'
            : pos.align === 'right'
              ? 'text-right'
              : 'text-center';
        return (
          <motion.span
            key={label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay + 0.5 + i * 0.12 }}
            style={{ position: 'absolute', ...pos.style, maxWidth: 90 }}
            className={`font-mono text-[10px] tracking-eyebrow text-parchment-60 leading-snug ${alignClass}`}
          >
            {label}
          </motion.span>
        );
      })}
    </motion.div>
  );
}
