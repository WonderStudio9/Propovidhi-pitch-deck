'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { TamSamSom } from '../visuals/tam-sam-som';

export function Market() {
  const d = deck.market;
  return (
    <SlideSection id="market">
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

      <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        <div className="md:col-span-6">
          <TamSamSom layers={d.layers} />
        </div>
        <div className="md:col-span-6">
          <Reveal>
            <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">BANGALORE WEDGE</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="text-display text-2xl md:text-3xl text-parchment-100 mt-3">
              {d.wedge.title}
            </h3>
          </Reveal>

          <ul className="mt-8 space-y-3">
            {d.wedge.milestones.map((m, i) => (
              <Reveal key={i} delay={0.2 + i * 0.08} as="li">
                <div className="flex items-baseline gap-6 border-b border-protocol-line py-3">
                  <span className="font-mono text-xs tracking-eyebrow text-vidhi-gold w-8 tabular-nums">
                    {m.tag}
                  </span>
                  <span className="text-parchment-80 text-base flex-1">{m.metric}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.9} className="mt-10">
            <p className="text-display text-xl md:text-2xl text-parchment-100 leading-snug">
              {d.wedge.kicker}
            </p>
          </Reveal>
        </div>
      </div>
    </SlideSection>
  );
}
