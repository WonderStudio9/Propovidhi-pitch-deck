'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { deck } from '@/content/deck';
import { Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';

export function GTM() {
  const d = deck.gtm;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // Drive horizontal track on desktop. -83% reveals the last card.
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '-83.33%']);
  const activeIdx = useTransform(scrollYProgress, (p) =>
    Math.min(d.months.length - 1, Math.max(0, Math.floor(p * d.months.length))),
  );

  return (
    <section id="gtm" className="relative">
      {/* Desktop: scroll-pinned horizontal scrub */}
      <div ref={ref} className="hidden md:block relative h-[300vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-deck px-6 md:px-12">
            <Reveal>
              <Eyebrow>{d.eyebrow}</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              text={d.title}
              className="text-display text-3xl md:text-5xl text-parchment-100 mt-6"
            />
          </div>

          <motion.div
            style={{ x }}
            className="mt-16 flex"
            aria-hidden={false}
          >
            {d.months.map((m, i) => (
              <Month key={i} index={i} active={activeIdx} {...m} />
            ))}
          </motion.div>

          <div className="mx-auto w-full max-w-deck px-6 md:px-12 mt-16">
            <p className="text-display text-xl md:text-2xl text-parchment-100">{d.closing}</p>
          </div>
        </div>
      </div>

      {/* Mobile: vertical stack */}
      <div className="md:hidden py-24 px-6">
        <Eyebrow>{d.eyebrow}</Eyebrow>
        <h2 className="text-display text-3xl text-parchment-100 mt-6">{d.title}</h2>
        <ul className="mt-12 space-y-6">
          {d.months.map((m, i) => (
            <li key={i} className="border-l border-vidhi-gold pl-5">
              <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">{m.tag}</p>
              <p className="text-parchment-80 mt-2 leading-relaxed">{m.body}</p>
            </li>
          ))}
        </ul>
        <p className="text-display text-xl text-parchment-100 mt-12">{d.closing}</p>
      </div>
    </section>
  );
}

function Month({
  tag,
  body,
  index,
  active,
}: {
  tag: string;
  body: string;
  index: number;
  active: import('framer-motion').MotionValue<number>;
}) {
  const isActive = useTransform(active, (v) => v === index);
  const color = useTransform(isActive, (v) => (v ? '#C5A44E' : 'rgba(245,240,232,0.4)'));
  return (
    <div className="shrink-0 w-screen px-12">
      <div className="max-w-2xl mx-auto">
        <motion.p
          style={{ color }}
          className="font-mono text-xs tracking-eyebrow"
        >
          {tag}
        </motion.p>
        <motion.p
          style={{ color }}
          className="text-display text-2xl md:text-3xl mt-6 leading-snug"
        >
          {body}
        </motion.p>
      </div>
    </div>
  );
}
