'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { HoverCard } from '../primitives/hover-card';
import { cn } from '@/lib/utils';

export function BusinessModel() {
  const d = deck.businessModel;
  return (
    <SlideSection id="business-model">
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

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-protocol-line">
        {d.streams.map((s, i) => (
          <Reveal key={s.name} delay={0.2 + i * 0.12} className="bg-protocol-black">
            <HoverCard className="p-8 h-full">
              <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">
                STREAM {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="text-display text-2xl text-parchment-100 mt-4">{s.name}</h3>
              <p className="mt-6 text-parchment-80 leading-relaxed">{s.body}</p>
            </HoverCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.6} className="mt-12">
        <div className="bg-protocol-ink border border-protocol-edge p-6 md:p-10 font-mono text-sm md:text-base">
          <p className="text-vidhi-gold tracking-eyebrow text-xs mb-6">
            {d.unitEcon.header}
          </p>
          <div className="space-y-2 max-w-xl">
            {d.unitEcon.rows.map((r) => {
              const emphasis = 'emphasis' in r && r.emphasis;
              const gold = 'gold' in r && r.gold;
              return (
                <div
                  key={r.k}
                  className={cn(
                    'flex justify-between border-b border-protocol-line py-2 tabular-nums',
                    emphasis && 'text-parchment-100',
                  )}
                >
                  <span className="text-parchment-60">{r.k}</span>
                  <span className={cn(gold && 'text-vidhi-gold')}>{r.v}</span>
                </div>
              );
            })}
          </div>
          <p className="text-vidhi-gold tracking-eyebrow text-xs mt-10 mb-4">LTV : CAC</p>
          <div className="space-y-2 max-w-xl">
            {d.unitEcon.ltv.map((r) => (
              <div key={r.k} className="flex justify-between border-b border-protocol-line py-2 tabular-nums">
                <span className="text-parchment-60">{r.k}</span>
                <span className="text-vidhi-gold">{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.8} className="mt-8">
        <p className="text-parchment-40 text-sm max-w-3xl">{d.footnote}</p>
      </Reveal>
    </SlideSection>
  );
}
