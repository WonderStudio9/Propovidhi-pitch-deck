'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { easing } from '@/lib/motion';
import type { ElementType } from 'react';

interface SplitTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
}

export function SplitText({
  text,
  as: Tag = 'h2',
  className,
  stagger = 0.05,
  duration = 0.8,
  delay = 0,
}: SplitTextProps) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      <span className="inline-flex flex-wrap" aria-hidden>
        {words.map((word, i) => (
          <span key={i} className="overflow-hidden inline-flex pr-[0.25em]">
            <motion.span
              initial={{ y: '110%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{
                duration,
                ease: easing.out,
                delay: delay + i * stagger,
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
