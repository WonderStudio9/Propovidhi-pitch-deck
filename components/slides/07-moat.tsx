'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import { FlywheelOrbit } from '../visuals/flywheel-orbit';

export function Moat() {
  const d = deck.moat;
  return (
    <SlideSection id="moat">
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

      <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-16 md:gap-y-20 place-items-center">
        {d.flywheels.map((fw, i) => (
          <FlywheelOrbit key={fw.name} name={fw.name} nodes={fw.nodes} delay={i * 0.18} />
        ))}
      </div>

      <Reveal delay={0.4} className="mt-20">
        <p className="text-display text-2xl md:text-3xl text-parchment-100 max-w-3xl">{d.closing}</p>
      </Reveal>
    </SlideSection>
  );
}
