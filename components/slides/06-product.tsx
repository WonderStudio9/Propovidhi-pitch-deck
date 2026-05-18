'use client';

import { deck } from '@/content/deck';
import { SlideSection, Eyebrow } from './slide-section';
import { SplitText } from '../primitives/split-text';
import { Reveal } from '../primitives/reveal';
import {
  MacBookFrame,
  IPhoneFrame,
  FairValueScreen,
  CopilotScreen,
  Callout,
} from '../visuals/device-frames';
import { UnitGridMockup } from '../visuals/unit-grid-mockup';

export function Product() {
  const d = deck.product;
  const macbookDevice = d.devices[0]!;
  const phoneDevices = d.devices.slice(1);

  return (
    <SlideSection id="product">
      <div className="max-w-4xl">
        <Reveal>
          <Eyebrow>{d.eyebrow}</Eyebrow>
        </Reveal>
        <SplitText
          as="h2"
          text={d.title}
          className="text-display text-3xl md:text-5xl text-parchment-100 mt-6 leading-[1.08]"
        />
        <Reveal delay={0.3}>
          <p className="mt-6 text-lg text-parchment-60 max-w-2xl">{d.sub}</p>
        </Reveal>
      </div>

      {/* Stats strip */}
      <Reveal delay={0.4} className="mt-12 border-y border-protocol-line">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-protocol-line">
          {d.stats.map((s) => (
            <div key={s.label} className="bg-protocol-black px-6 py-5">
              <p className="text-display text-3xl md:text-4xl text-vidhi-gold tabular-nums">
                {s.value}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-eyebrow text-parchment-60 uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* MacBook centerpiece with side callouts */}
      <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
        <div className="hidden lg:flex lg:col-span-2 flex-col gap-10 pt-12">
          {macbookDevice.callouts
            ?.filter((c) => c.side === 'left')
            .map((c, i) => (
              <Callout key={i} text={c.text} side="left" delay={0.4 + i * 0.15} />
            ))}
        </div>

        <div className="lg:col-span-8">
          <MacBookFrame caption={macbookDevice.label.toUpperCase()}>
            <UnitGridMockup />
          </MacBookFrame>
        </div>

        <div className="hidden lg:flex lg:col-span-2 flex-col gap-10 pt-12 items-end">
          {macbookDevice.callouts
            ?.filter((c) => c.side === 'right')
            .map((c, i) => (
              <Callout key={i} text={c.text} side="right" delay={0.5 + i * 0.15} />
            ))}
        </div>
      </div>

      {/* iPhones below the MacBook */}
      <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
        <div>
          <Reveal>
            <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">
              {phoneDevices[0]!.label.toUpperCase()}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 flex justify-center">
            <IPhoneFrame side="left" delay={0.2}>
              <FairValueScreen />
            </IPhoneFrame>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mt-6 text-parchment-80 text-sm md:text-base leading-relaxed max-w-md mx-auto text-center">
              {phoneDevices[0]!.caption}
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="font-mono text-xs tracking-eyebrow text-vidhi-gold">
              {phoneDevices[1]!.label.toUpperCase()}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 flex justify-center">
            <IPhoneFrame side="right" delay={0.3}>
              <CopilotScreen />
            </IPhoneFrame>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mt-6 text-parchment-80 text-sm md:text-base leading-relaxed max-w-md mx-auto text-center">
              {phoneDevices[1]!.caption}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Footer note */}
      <Reveal delay={0.6} className="mt-16 md:mt-20 pt-10 border-t border-protocol-line">
        <p className="font-mono text-xs tracking-eyebrow text-parchment-40 max-w-3xl mx-auto text-center">
          UI exports available from Sleek — drop into{' '}
          <span className="text-parchment-80">public/images/product/</span> to replace the in-deck
          mockups
        </p>
      </Reveal>
    </SlideSection>
  );
}
