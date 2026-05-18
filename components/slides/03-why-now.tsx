'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { WhyNowGrid } from '../visuals/why-now-grid';

export function WhyNow() {
  const d = deck.whyNow;
  return (
    <SlideSection id="why-now">
      <div className="max-w-3xl">
        <Reveal>
          <Eyebrow>{d.eyebrow}</Eyebrow>
        </Reveal>
        <SplitText
          as="h2"
          text={d.title}
          className="text-display text-3xl md:text-5xl text-parchment-100 mt-6 leading-[1.08]"
        />
      </div>

      <div className="mt-16 md:mt-20">
        <WhyNowGrid forces={d.forces} />
      </div>

      <Reveal delay={0.4} className="mt-16 md:mt-20">
        <SplitText
          as="p"
          text={d.closing}
          className="text-display text-2xl md:text-4xl text-parchment-100 max-w-3xl"
          stagger={0.08}
        />
      </Reveal>
    </SlideSection>
  );
}
