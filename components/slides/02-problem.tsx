'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { HoverCard } from '../primitives/hover-card';

export function Problem() {
  const d = deck.problem;
  return (
    <SlideSection id="problem">
      <div className="grid grid-cols-12 gap-6 md:gap-8">
        <div className="col-span-12 md:col-span-9">
          <Reveal>
            <Eyebrow>{d.eyebrow}</Eyebrow>
          </Reveal>
          <SplitText
            as="h2"
            text={d.title}
            className="text-display text-3xl md:text-5xl text-parchment-100 mt-6 leading-[1.08]"
            stagger={0.045}
          />
        </div>

        <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-protocol-line mt-12 md:mt-20">
          {d.cards.map((c, i) => (
            <Reveal key={c.role} delay={0.18 + i * 0.12} className="bg-protocol-black">
              <HoverCard className="p-8 md:p-10 h-full">
                <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">{c.role.toUpperCase()}</p>
                <blockquote className="mt-6 text-xl md:text-2xl text-parchment-100 text-display leading-snug">
                  {c.quote}
                </blockquote>
                <p className="mt-4 text-sm text-parchment-60">{c.author}</p>
                <p className="mt-8 text-sm text-parchment-80 leading-relaxed">{c.caption}</p>
              </HoverCard>
            </Reveal>
          ))}
        </div>

        <div className="col-span-12 mt-20 md:mt-28 flex justify-center">
          <SplitText
            as="p"
            text={d.closing}
            className="text-display text-3xl md:text-5xl text-parchment-100 text-center max-w-3xl"
            stagger={0.08}
          />
        </div>
      </div>
    </SlideSection>
  );
}
