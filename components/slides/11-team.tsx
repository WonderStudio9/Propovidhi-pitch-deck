'use client';

import { motion } from 'framer-motion';
import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { Marquee } from '../primitives/marquee';
import { easing } from '@/lib/motion';

export function Team() {
  const d = deck.team;
  return (
    <SlideSection id="team">
      <div className="max-w-3xl">
        <Reveal>
          <Eyebrow>{d.eyebrow}</Eyebrow>
        </Reveal>
        <SplitText
          as="h2"
          text={d.title}
          className="text-display text-3xl md:text-5xl text-parchment-100 mt-6"
        />
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.4, ease: easing.out }}
          className="md:col-span-5 relative aspect-[4/5] bg-protocol-ink border border-protocol-edge overflow-hidden"
        >
          {/* Placeholder editorial portrait — gradient + monogram */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1610] via-[#0f0f0f] to-[#080806]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-display text-[200px] text-vidhi-gold/15">P</span>
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-mono text-[10px] tracking-eyebrow text-parchment-40">PORTRAIT · TO BE REPLACED</p>
          </div>
        </motion.div>

        <div className="md:col-span-7">
          <Reveal>
            <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">{d.founder.role}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-display text-3xl md:text-4xl text-parchment-100 mt-3">{d.founder.name}</h3>
          </Reveal>

          <div className="mt-10 space-y-6">
            {d.founder.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.18}>
                <p className="text-parchment-80 text-base md:text-lg leading-relaxed">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Reveal delay={0.4} className="mt-20 pt-10 border-t border-protocol-line">
        <p className="font-mono text-xs tracking-eyebrow text-parchment-40 mb-6">ADVISORS</p>
        <Marquee speed={36}>
          {d.advisors.map((a) => (
            <div key={a.name} className="flex items-baseline gap-3 whitespace-nowrap">
              <span className="text-display text-xl text-parchment-100">{a.name}</span>
              <span className="font-mono text-xs tracking-eyebrow text-parchment-40">
                · ex {a.from}
              </span>
            </div>
          ))}
        </Marquee>
      </Reveal>
    </SlideSection>
  );
}
