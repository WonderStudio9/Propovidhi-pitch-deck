'use client';

import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';

type Force = { key: string; body: string };

export function WhyNowGrid({ forces }: { forces: readonly Force[] }) {
  const order = [0, 1, 2, 3]; // visual order: TL TR BL BR

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 gap-px bg-protocol-line">
      {forces.map((f, i) => (
        <motion.div
          key={f.key}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.7, ease: easing.out, delay: order.indexOf(i) * 0.18 }}
          className="bg-protocol-black p-8 md:p-10"
        >
          <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">
            {String(i + 1).padStart(2, '0')}
          </p>
          <h3 className="text-display text-2xl mt-3 text-parchment-100">{f.key}</h3>
          <p className="mt-4 text-parchment-80 leading-relaxed">{f.body}</p>
        </motion.div>
      ))}

      {/* Center node */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 1.0, ease: easing.out }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center"
      >
        <div className="h-24 w-24 rounded-full border-[1.5px] border-vidhi-gold bg-protocol-black flex items-center justify-center">
          <span className="font-mono text-[10px] tracking-eyebrow text-vidhi-gold">PROPVIDHI</span>
        </div>
      </motion.div>
    </div>
  );
}
