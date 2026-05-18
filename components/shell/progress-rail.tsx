'use client';

import { useEffect, useState } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { sections } from '@/content/deck';
import { cn } from '@/lib/utils';

export function ProgressRail({ onJump }: { onJump: (id: string) => void }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const viewportMid = window.scrollY + window.innerHeight / 3;
      let bestIdx = 0;
      let bestDist = Infinity;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const dist = Math.abs(el.offsetTop - viewportMid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      setActive(bestIdx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Tooltip.Provider delayDuration={120}>
      <aside
        className="fixed right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 z-40"
        aria-label="Section navigation"
      >
        {sections.map((s, i) => (
          <Tooltip.Root key={s.id}>
            <Tooltip.Trigger asChild>
              <button
                onClick={() => onJump(s.id)}
                aria-label={`Jump to ${s.label}`}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300 ease-out',
                  active === i
                    ? 'bg-vidhi-gold w-4'
                    : 'bg-parchment-20 hover:bg-parchment-40 w-1.5',
                )}
              />
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="left"
                sideOffset={12}
                className="font-mono text-xs tracking-eyebrow text-parchment-80 bg-protocol-ink border border-protocol-edge px-3 py-1.5 rounded-sm"
              >
                {s.n} · {s.label}
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </aside>
    </Tooltip.Provider>
  );
}
