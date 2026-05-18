'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { easing } from '@/lib/motion';

type Pillar = { name: string; features: readonly string[] };

export function ArchitectureDiagram({
  pillars,
  substrate,
}: {
  pillars: readonly Pillar[];
  substrate: readonly string[];
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-protocol-line">
        {pillars.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, ease: easing.out, delay: i * 0.16 }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              'group relative bg-protocol-black p-8 md:p-10 transition-colors duration-300',
              hovered !== null && hovered !== i ? 'opacity-60' : 'opacity-100',
            )}
          >
            <div
              className={cn(
                'absolute inset-y-0 left-0 w-px transition-colors duration-300',
                hovered === i ? 'bg-vidhi-gold' : 'bg-transparent',
              )}
            />
            <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className="text-display text-2xl md:text-3xl mt-4 text-parchment-100">{p.name}</h3>
            <ul className="mt-6 space-y-2 text-parchment-80 text-base">
              {p.features.map((f) => (
                <li key={f} className="leading-relaxed">
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Intelligence substrate */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6, ease: easing.out }}
        className="mt-px relative bg-protocol-ink p-8 md:p-10"
      >
        {/* Gold double-line that draws across the top */}
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: easing.out, delay: 0.7 }}
          style={{ transformOrigin: '0% 50%' }}
          className="block absolute top-0 left-0 right-0 h-px bg-vidhi-gold"
        />
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: easing.out, delay: 0.85 }}
          style={{ transformOrigin: '0% 50%' }}
          className="block absolute top-1 left-0 right-0 h-px bg-vidhi-gold/40"
        />
        <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">INTELLIGENCE LAYER</p>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-parchment-80">
          {substrate.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.1 + i * 0.08, ease: easing.out }}
              className="text-base"
            >
              <span className="text-vidhi-gold mr-2">·</span>
              {s}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
