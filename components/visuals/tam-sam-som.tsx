'use client';

import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';

type Layer = { label: string; value: string; usd: string };

export function TamSamSom({ layers }: { layers: readonly Layer[] }) {
  const sizes = [100, 68, 36]; // percentages of the outer square

  return (
    <div className="relative aspect-square w-full max-w-[480px] mx-auto">
      {layers.map((layer, i) => {
        const size = sizes[i] ?? 100;
        const isInner = i === layers.length - 1;
        return (
          <motion.div
            key={layer.label}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, ease: easing.out, delay: i * 0.3 }}
            className="absolute"
            style={{
              width: `${size}%`,
              height: `${size}%`,
              left: `${(100 - size) / 2}%`,
              top: `${(100 - size) / 2}%`,
            }}
          >
            <div
              className={`relative w-full h-full border ${
                isInner ? 'border-vidhi-gold' : 'border-parchment-20'
              }`}
              style={
                isInner
                  ? { boxShadow: 'inset 0 0 24px rgba(197,164,78,0.18)' }
                  : undefined
              }
            >
              <div className="absolute top-3 left-3 font-mono text-[10px] tracking-eyebrow text-parchment-40">
                {layer.label}
              </div>
              {isInner && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center px-2">
                  <p className="text-display text-2xl text-vidhi-gold">{layer.value}</p>
                  <p className="font-mono text-[10px] tracking-eyebrow text-parchment-60">
                    {layer.usd}
                  </p>
                </div>
              )}
              {!isInner && (
                <div
                  className="absolute"
                  style={{
                    bottom: '12px',
                    right: '12px',
                  }}
                >
                  <p className="text-display text-base text-parchment-100 text-right">{layer.value}</p>
                  <p className="font-mono text-[10px] tracking-eyebrow text-parchment-40 text-right">
                    {layer.usd}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
