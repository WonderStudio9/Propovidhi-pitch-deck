'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function SlideSection({
  id,
  children,
  className,
  fullBleed = false,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  fullBleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        'relative min-h-screen w-full flex flex-col justify-center py-24 md:py-32',
        className,
      )}
    >
      <div className={cn(fullBleed ? 'w-full' : 'mx-auto w-full max-w-deck px-6 md:px-12')}>
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-eyebrow text-parchment-40 uppercase">{children}</p>
  );
}
