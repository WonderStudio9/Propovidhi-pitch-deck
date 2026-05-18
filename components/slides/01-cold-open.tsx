'use client';

import { motion } from 'framer-motion';
import { easing, duration } from '@/lib/motion';
import { deck } from '@/content/deck';

export function ColdOpen() {
  const parts = deck.coldOpen.headlineParts;

  return (
    <section
      id="cold-open"
      className="relative min-h-screen w-full flex flex-col"
    >
      {/* Top wordmark */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: easing.out }}
        className="mx-auto w-full max-w-deck px-6 md:px-12 pt-10 flex items-center justify-between"
      >
        <span className="font-mono text-xs tracking-eyebrow text-parchment-40">
          {deck.coldOpen.eyebrow}
        </span>
        <span className="text-display text-sm text-vidhi-gold tracking-eyebrow">
          {deck.meta.wordmark.toUpperCase()}
        </span>
      </motion.div>

      <div className="flex-1 flex items-center">
        <div className="mx-auto w-full max-w-deck px-6 md:px-12">
          <div className="max-w-[920px]" style={{ marginTop: '6vh' }}>
            <h1
              className="text-display text-parchment-100 leading-[1.04]"
              style={{ fontSize: 'clamp(40px, 7vw, 120px)' }}
              aria-label={parts.join('')}
            >
              {parts.map((part, i) => {
                const isGold = part === '$650B' || part === '$5.8T';
                return (
                  <span key={i} className="inline-flex flex-wrap">
                    {part.split(' ').map((word, j) => (
                      <span key={j} className="overflow-hidden inline-flex pr-[0.22em]">
                        <motion.span
                          initial={{ y: '110%' }}
                          animate={{ y: '0%' }}
                          transition={{
                            duration: 0.9,
                            ease: easing.out,
                            delay: 0.2 + (i * 0.06 + j * 0.05),
                          }}
                          className={isGold ? 'inline-block text-vidhi-gold' : 'inline-block'}
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                );
              })}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: easing.out, delay: 1.4 }}
              className="mt-8 text-lg md:text-xl text-parchment-60 max-w-xl"
            >
              {deck.coldOpen.sub}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: easing.out, delay: 2.0 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] tracking-eyebrow text-parchment-40">
          {deck.coldOpen.cue}
        </span>
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="block w-px h-10 bg-vidhi-gold"
        />
      </motion.div>
    </section>
  );
}
