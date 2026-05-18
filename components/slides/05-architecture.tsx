'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { ArchitectureDiagram } from '../visuals/architecture-diagram';

export function Architecture() {
  const d = deck.architecture;
  return (
    <SlideSection id="architecture">
      <div className="max-w-3xl">
        <Reveal>
          <Eyebrow>{d.eyebrow}</Eyebrow>
        </Reveal>
        <SplitText
          as="h2"
          text={d.title}
          className="text-display text-4xl md:text-6xl text-parchment-100 mt-6"
        />
        <Reveal delay={0.3}>
          <p className="mt-6 text-lg md:text-xl text-parchment-60">{d.sub}</p>
        </Reveal>
      </div>

      <div className="mt-16 md:mt-20">
        <ArchitectureDiagram pillars={d.pillars} substrate={d.substrate} />
      </div>

      <Reveal delay={0.6} className="mt-20">
        <SplitText
          as="p"
          text={d.closing}
          className="text-display text-2xl md:text-3xl text-parchment-100 max-w-3xl"
          stagger={0.07}
        />
      </Reveal>
    </SlideSection>
  );
}
