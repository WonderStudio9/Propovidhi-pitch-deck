'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { RevenueChart } from '../visuals/revenue-chart';
import { KineticNumber } from '../primitives/kinetic-number';

export function Financials() {
  const d = deck.financials;
  return (
    <SlideSection id="financials">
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
        {d.checkpoints.map((c, i) => (
          <Reveal key={c.year} delay={0.2 + i * 0.12} className="bg-protocol-black">
            <div className="p-8 md:p-10">
              <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">{c.year}</p>
              <div className="mt-6 space-y-4 font-mono tabular-nums">
                {c.rows.map((row) => (
                  <div key={row.k} className="flex justify-between items-baseline border-b border-protocol-line pb-3">
                    <span className="text-parchment-60 text-sm">{row.k}</span>
                    <span className="text-parchment-100 text-base">
                      {'kinetic' in row && row.kinetic ? (
                        <span className="text-display text-vidhi-gold text-3xl">
                          <KineticNumber to={row.v.replace('₹', '').replace(' Cr', '')} prefix="₹" suffix=" Cr" />
                        </span>
                      ) : (
                        row.v
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.6} className="mt-16">
        <RevenueChart data={d.sparkline} breakeven={d.breakeven} />
      </Reveal>

      <Reveal delay={0.8} className="mt-12">
        <p className="text-parchment-40 text-sm max-w-3xl leading-relaxed">{d.footnote}</p>
      </Reveal>
    </SlideSection>
  );
}
