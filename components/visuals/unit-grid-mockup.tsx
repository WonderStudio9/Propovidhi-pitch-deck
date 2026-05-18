'use client';

import { motion } from 'framer-motion';
import { easing } from '@/lib/motion';
import { Fragment, useMemo } from 'react';

type CellStatus = 'available' | 'sold' | 'booked' | 'blocked' | 'hold' | 'verified';

const STATUS_COLORS: Record<CellStatus, string> = {
  available: 'bg-[#1F2C25] border-[#2E4A3A]',
  sold: 'bg-[#1A1A1A] border-[#2A2A2A]',
  booked: 'bg-[#1A2333] border-[#2A3A55]',
  blocked: 'bg-[#2F2814] border-[#4A3F1F]',
  hold: 'bg-[#2C1A1A] border-[#4A2828]',
  verified: 'bg-[#231B0E] border-vidhi-gold',
};

export function UnitGridMockup() {
  const rows = 9;
  const cols = 14;

  const { cells, counts } = useMemo(() => {
    const out: CellStatus[][] = [];
    const c = { available: 0, sold: 0, booked: 0, blocked: 0, hold: 0, verified: 0 };
    let seed = 7;
    const next = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let r = 0; r < rows; r++) {
      const row: CellStatus[] = [];
      for (let col = 0; col < cols; col++) {
        const r2 = next();
        let s: CellStatus;
        if (r2 < 0.06) s = 'verified';
        else if (r2 < 0.34) s = 'sold';
        else if (r2 < 0.48) s = 'booked';
        else if (r2 < 0.54) s = 'blocked';
        else if (r2 < 0.57) s = 'hold';
        else s = 'available';
        row.push(s);
        c[s]++;
      }
      out.push(row);
    }
    return { cells: out, counts: c };
  }, []);

  const total = rows * cols;
  const soldPct = Math.round(((counts.sold + counts.booked) / total) * 100);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a2a2a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a2a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#2a3a2a]" />
          <span className="ml-3 font-mono text-[10px] tracking-eyebrow text-parchment-40">
            PROPVIDHI HUB · TOWER B · UNIT GRID
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px] tracking-eyebrow">
          <span className="text-parchment-40">PROJECT</span>
          <span className="text-parchment-100">SKYLINE · BANGALORE</span>
          <span className="h-3 w-px bg-protocol-edge" />
          <span className="text-vidhi-gold">LIVE</span>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-4 gap-px bg-protocol-line mb-3 border-t border-b border-protocol-line">
        {[
          { k: 'Total units', v: String(total), tone: 'text-parchment-100' },
          { k: 'Absorbed', v: `${soldPct}%`, tone: 'text-vidhi-gold' },
          { k: 'Available', v: String(counts.available), tone: 'text-[#5FB37C]' },
          { k: 'Avg ₹/sqft', v: '₹6,420', tone: 'text-parchment-100' },
        ].map((kpi) => (
          <div key={kpi.k} className="bg-protocol-black px-3 py-2">
            <p className="font-mono text-[8px] tracking-eyebrow text-parchment-40">
              {kpi.k.toUpperCase()}
            </p>
            <p className={`font-mono text-base tabular-nums mt-0.5 ${kpi.tone}`}>{kpi.v}</p>
          </div>
        ))}
      </div>

      <div className="flex-1 flex gap-3">
        {/* The grid */}
        <div
          className="flex-1 grid gap-[3px]"
          style={{ gridTemplateColumns: `auto repeat(${cols}, 1fr)` }}
        >
          <div />
          {Array.from({ length: cols }, (_, c) => (
            <div key={`h-${c}`} className="text-center font-mono text-[9px] text-parchment-40">
              {String(c + 1).padStart(2, '0')}
            </div>
          ))}
          {cells.map((row, r) => (
            <Fragment key={`row-${r}`}>
              <div className="font-mono text-[9px] text-parchment-40 pr-2 flex items-center">
                F{rows - r}
              </div>
              {row.map((status, c) => (
                <motion.div
                  key={`${r}-${c}`}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.25,
                    delay: 0.4 + (r * cols + c) * 0.008,
                    ease: easing.out,
                  }}
                  className={`aspect-square border ${STATUS_COLORS[status]}`}
                />
              ))}
            </Fragment>
          ))}
        </div>

        {/* Right sidebar — selected unit panel */}
        <div className="hidden md:flex w-44 flex-col bg-protocol-ink border border-protocol-line p-3">
          <p className="font-mono text-[8px] tracking-eyebrow text-vidhi-gold">SELECTED</p>
          <p className="text-display text-sm text-parchment-100 mt-1">F7 · 09</p>
          <p className="font-mono text-[9px] text-parchment-60 mt-0.5">3 BHK · 1,240 sqft</p>

          <div className="mt-3 space-y-1.5 font-mono text-[9px] tabular-nums">
            <Row k="Listed" v="₹1.42 Cr" />
            <Row k="Fair value" v="₹1.36 Cr" />
            <Row k="Sqft rate" v="₹11,452" />
            <Row k="Floor pref." v="+4%" gold />
          </div>

          <div className="mt-auto pt-3 border-t border-protocol-line">
            <p className="font-mono text-[8px] tracking-eyebrow text-vidhi-gold">
              AI RECOMMENDATION
            </p>
            <p className="font-mono text-[9px] text-parchment-80 leading-snug mt-1">
              Demand for 3 BHK up 34% MoM. Hold price; release F8 inventory.
            </p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[9px] tracking-eyebrow text-parchment-60">
        {(
          [
            ['available', `AVAILABLE · ${counts.available}`],
            ['booked', `BOOKED · ${counts.booked}`],
            ['sold', `SOLD · ${counts.sold}`],
            ['blocked', `BLOCKED · ${counts.blocked}`],
            ['hold', `LEGAL HOLD · ${counts.hold}`],
            ['verified', `VERIFIED · ${counts.verified}`],
          ] as const
        ).map(([k, l]) => (
          <div key={k} className="flex items-center gap-1.5">
            <span className={`h-2 w-2 border ${STATUS_COLORS[k]}`} />
            <span>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Row({ k, v, gold = false }: { k: string; v: string; gold?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-parchment-60">{k}</span>
      <span className={gold ? 'text-vidhi-gold' : 'text-parchment-100'}>{v}</span>
    </div>
  );
}
