'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { Reveal } from '../primitives/reveal';
import { Magnetic } from '../primitives/magnetic';
import { RingChart } from '../visuals/ring-chart';
import { easing } from '@/lib/motion';

export function Ask() {
  const d = deck.ask;
  return (
    <SlideSection id="ask">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        <div className="md:col-span-6">
          <Reveal>
            <Eyebrow>{d.eyebrow}</Eyebrow>
          </Reveal>
          <h2
            className="text-display text-parchment-100 mt-6"
            style={{ fontSize: 'clamp(40px, 6vw, 88px)' }}
          >
            {d.headline.split('. ').map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={{ y: '110%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: easing.out, delay: i * 0.18 }}
                  className="inline-block"
                >
                  {line}
                  {i < d.headline.split('. ').length - 1 && '.'}
                </motion.span>
              </span>
            ))}
          </h2>

          <Reveal delay={0.5} className="mt-12">
            <p className="font-mono text-xs tracking-eyebrow text-parchment-40 mb-4">
              SERIES A TRIGGERS
            </p>
            <ul className="space-y-2.5">
              {d.triggers.map((t) => (
                <li key={t} className="flex items-baseline gap-3 text-parchment-80">
                  <span className="text-vidhi-gold">·</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="md:col-span-6">
          <RingChart data={d.use} />
        </div>
      </div>

      <Reveal delay={0.6} className="mt-24 md:mt-32 max-w-5xl mx-auto text-center">
        <p
          className="text-display text-parchment-100 leading-[1.1]"
          style={{ fontSize: 'clamp(28px, 5vw, 72px)' }}
        >
          {d.closing}
        </p>
      </Reveal>

      <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-6">
        <Magnetic>
          <button className="group relative inline-flex items-center gap-3 bg-vidhi-gold text-protocol-black px-7 py-4 font-mono text-sm tracking-eyebrow uppercase">
            {d.ctas.primary}
            <ArrowUpRight strokeWidth={1.5} size={16} />
            <motion.span
              aria-hidden
              className="absolute inset-0 ring-1 ring-vidhi-gold"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </button>
        </Magnetic>
        <a
          href="#"
          className="inline-flex items-center gap-2 font-mono text-sm tracking-eyebrow uppercase text-parchment-80 hover:text-vidhi-gold transition-colors border-b border-parchment-20 hover:border-vidhi-gold pb-1"
        >
          {d.ctas.secondary}
          <ArrowUpRight strokeWidth={1.5} size={14} />
        </a>
      </div>

      {/* Closing block */}
      <div className="mt-32 pt-12 border-t border-protocol-line text-center">
        <p className="text-display text-vidhi-gold text-xl">{deck.meta.wordmark}</p>
        <p className="mt-3 font-mono text-xs tracking-eyebrow text-parchment-40">
          {deck.meta.contact.founder} · {deck.meta.contact.email} · {deck.meta.contact.site}
        </p>
        <p className="mt-3 font-mono text-[10px] tracking-eyebrow text-parchment-20">
          © 2026 PROPVIDHI · CONFIDENTIAL · NOT AN OFFER TO SELL SECURITIES
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-6 font-mono text-xs tracking-eyebrow text-parchment-40 hover:text-vidhi-gold transition-colors"
        >
          ↑ BACK TO START
        </button>
      </div>
    </SlideSection>
  );
}
