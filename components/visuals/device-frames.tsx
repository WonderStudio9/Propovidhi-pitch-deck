'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';

export function MacBookFrame({
  children,
  caption,
}: {
  children: ReactNode;
  caption?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.2, ease: easing.out }}
      className="relative w-full max-w-5xl mx-auto"
    >
      {/* Top window-chrome caption */}
      {caption && (
        <p className="font-mono text-[10px] tracking-eyebrow text-parchment-40 mb-3">
          {caption}
        </p>
      )}
      <div className="bg-[#0c0c0c] border border-protocol-edge rounded-lg p-3 shadow-2xl">
        <div className="bg-protocol-black border border-protocol-line rounded-md aspect-[16/10] p-5 md:p-7 overflow-hidden">
          {children}
        </div>
      </div>
      <div className="h-2 bg-[#1a1a1a] rounded-b-2xl w-[108%] -mx-[4%] -mt-px" />
    </motion.div>
  );
}

// Annotated callout that anchors a label to a corner of a device with a thin gold leader line.
export function Callout({
  text,
  side = 'left',
  delay = 0,
}: {
  text: string;
  side?: 'left' | 'right';
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -12 : 12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease: easing.out, delay }}
      className={`flex items-center gap-3 ${side === 'right' ? 'flex-row-reverse text-right' : ''}`}
    >
      <span className="h-px w-10 bg-vidhi-gold flex-shrink-0" />
      <p className="font-mono text-[11px] tracking-eyebrow text-vidhi-gold uppercase max-w-[180px] leading-snug">
        {text}
      </p>
    </motion.div>
  );
}

export function IPhoneFrame({
  children,
  delay = 0,
  side = 'left',
}: {
  children: ReactNode;
  delay?: number;
  side?: 'left' | 'right';
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease: easing.out, delay }}
      className="relative w-[200px] mx-auto"
    >
      <div className="bg-[#0c0c0c] border border-protocol-edge rounded-[28px] p-2 shadow-2xl">
        <div className="bg-protocol-black border border-protocol-line rounded-[22px] aspect-[9/19] p-3 overflow-hidden relative">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 h-1 w-12 bg-[#1a1a1a] rounded-full" />
          <div className="mt-4 h-full">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function FairValueScreen() {
  return (
    <div className="text-parchment-100 h-full flex flex-col">
      <p className="font-mono text-[8px] tracking-eyebrow text-parchment-40">FAIR VALUE</p>
      <p className="text-display text-sm mt-1">Tower B · 1204</p>
      <p className="font-mono text-[8px] text-parchment-60">3 BHK · 1,240 sqft · Whitefield</p>
      <div className="mt-3 border-t border-protocol-line pt-3 space-y-1">
        <Row k="Listed" v="₹1.42 Cr" />
        <Row k="Comparables" v="₹1.36 Cr" />
        <Row k="Hedonic est." v="₹1.36 Cr" />
      </div>
      <div className="mt-auto bg-vidhi-gold/10 border border-vidhi-gold/40 p-2">
        <p className="font-mono text-[8px] tracking-eyebrow text-vidhi-gold">VERDICT</p>
        <p className="text-display text-vidhi-gold text-xl">+4%</p>
        <p className="text-[8px] text-parchment-80">above fair value</p>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between font-mono text-[9px] tabular-nums">
      <span className="text-parchment-60">{k}</span>
      <span className="text-parchment-100">{v}</span>
    </div>
  );
}

export function CopilotScreen() {
  const fullMessage =
    "Hi Aarav — circling back on Tower B 1204. The builder approved a 3% discount this morning. Site visit Saturday 11 AM works?";
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setTyped(fullMessage);
      return;
    }
    let i = 0;
    const interval = window.setInterval(() => {
      i++;
      setTyped(fullMessage.slice(0, i));
      if (i >= fullMessage.length) window.clearInterval(interval);
    }, 28);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="text-parchment-100 h-full flex flex-col">
      <p className="font-mono text-[8px] tracking-eyebrow text-parchment-40">PARTNER COPILOT</p>
      <p className="text-display text-sm mt-1">Drafting follow-up</p>
      <p className="font-mono text-[8px] text-parchment-60">Aarav · WhatsApp</p>
      <div className="mt-3 bg-protocol-ink border border-protocol-line p-2 flex-1">
        <p className="text-[10px] leading-snug text-parchment-100">
          {typed}
          <span className="inline-block w-[1px] h-[10px] bg-vidhi-gold ml-[1px] animate-pulse align-[-1px]" />
        </p>
      </div>
      <div className="mt-2 flex gap-1.5">
        <button className="flex-1 bg-vidhi-gold/15 border border-vidhi-gold/40 text-vidhi-gold text-[9px] font-mono tracking-eyebrow py-1.5">
          SEND
        </button>
        <button className="flex-1 border border-protocol-edge text-parchment-60 text-[9px] font-mono tracking-eyebrow py-1.5">
          REVISE
        </button>
      </div>
    </div>
  );
}
