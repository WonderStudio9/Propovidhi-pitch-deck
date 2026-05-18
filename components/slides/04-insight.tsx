'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { Reveal } from '../primitives/reveal';
import { easing } from '@/lib/motion';

export function Insight() {
  const d = deck.insight;
  const [before, after] = d.headline.split(d.trappedSpan);
  return (
    <SlideSection id="insight">
      <div className="max-w-[980px] mx-auto py-20 md:py-32">
        <Reveal>
          <Eyebrow>{d.eyebrow}</Eyebrow>
        </Reveal>

        <h2 className="mt-10 text-display text-4xl md:text-6xl text-parchment-100 text-center leading-[1.08]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: easing.out }}
              className="inline-block"
            >
              {before}
              <span className="text-vidhi-gold">{d.trappedSpan}</span>
              {after}
            </motion.span>
          </span>
        </h2>

        <div className="mt-16 space-y-6 max-w-2xl mx-auto">
          {d.lines.map((line, i) => (
            <div key={i}>
              <Reveal delay={0.2 + i * 0.18}>
                <p className="text-xl md:text-2xl text-parchment-80 leading-relaxed">{line}</p>
              </Reveal>
              {i < d.lines.length - 1 && (
                <Reveal delay={0.3 + i * 0.18} className="flex justify-center my-6">
                  <Plus className="text-parchment-40" strokeWidth={1.25} size={16} />
                </Reveal>
              )}
            </div>
          ))}
        </div>

        <Reveal delay={1.0} className="mt-20">
          <p className="text-display text-2xl md:text-3xl italic text-parchment-100 max-w-2xl mx-auto text-center leading-snug">
            {d.pullQuote}
          </p>
        </Reveal>
      </div>
    </SlideSection>
  );
}
