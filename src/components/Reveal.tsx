'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type Direction = 'up' | 'left' | 'right' | 'zoom' | 'none';

const offsets: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  up: { y: 28 },
  left: { x: -34 },
  right: { x: 34 },
  zoom: { scale: 0.94 },
  none: {},
};

/**
 * Revela o conteúdo quando entra na viewport.
 * Respeita `prefers-reduced-motion`: nesse caso renderiza direto, sem animar.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.75,
  className,
  as = 'div',
  amount = 0.25,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'span' | 'article';
  amount?: number;
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as];

  if (reduced) {
    const Plain = as as 'div';
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 0.7, 0.28, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Stagger simples para listas: aplica delay incremental por índice. */
export function RevealList({
  children,
  className,
  step = 0.08,
  start = 0.1,
  direction = 'left',
}: {
  children: ReactNode[];
  className?: string;
  step?: number;
  start?: number;
  direction?: Direction;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} direction={direction} delay={start + i * step}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
