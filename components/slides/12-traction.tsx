'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { CountUp } from '../primitives/count-up';
import { HoverCard } from '../primitives/hover-card';

export function Traction() {
  const d = deck.traction;
  return (
    <SlideSection id="traction">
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

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-protocol-line">
        {d.tiles.map((t, i) => (
          <Reveal key={i} delay={0.2 + i * 0.1} className="bg-protocol-black">
            <div className="p-8 md:p-10">
              <p className="text-display text-5xl md:text-6xl text-vidhi-gold">
                <CountUp to={t.value} prefix={'prefix' in t ? t.prefix as string : ''} duration={1.6} format="integer" />
              </p>
              <p className="mt-5 text-parchment-80 text-sm leading-relaxed">{t.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.6} className="mt-16">
        <p className="font-mono text-xs tracking-eyebrow text-parchment-40 mb-6">BUILDER LOIs</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-protocol-line">
          {d.builders.map((b) => (
            <HoverCard key={b} className="p-6 flex items-center justify-center text-parchment-60 hover:text-parchment-100 transition-colors">
              <span className="font-mono text-sm tracking-eyebrow">{b}</span>
            </HoverCard>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.8} className="mt-16">
        <p className="text-display text-xl md:text-2xl text-parchment-100 max-w-3xl">{d.closing}</p>
      </Reveal>
    </SlideSection>
  );
}
