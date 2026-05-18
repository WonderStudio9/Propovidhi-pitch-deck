'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function HoverCard({
  children,
  className,
  goldOnHover = true,
}: {
  children: ReactNode;
  className?: string;
  goldOnHover?: boolean;
}) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn(
        'relative bg-protocol-ink border border-transparent transition-colors duration-300',
        hover && goldOnHover ? 'border-vidhi-gold/40' : '',
        className,
      )}
    >
      {/* Animated corner brackets that close inward on hover */}
      {goldOnHover && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ opacity: hover ? 1 : 0 }}
        >
          <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-vidhi-gold" />
          <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-vidhi-gold" />
          <span className="absolute left-0 bottom-0 h-4 w-4 border-l border-b border-vidhi-gold" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-vidhi-gold" />
        </span>
      )}
      {children}
    </div>
  );
}
