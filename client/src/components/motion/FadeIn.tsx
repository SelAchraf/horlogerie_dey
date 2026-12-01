import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT, IN_VIEW, RISE, RISE_DURATION } from './ease';

/**
 * The site's one entrance for blocks (D-053): fades in while rising 14px, once, when it scrolls
 * into view. Opacity and transform only; under reduced motion the block is simply shown.
 */
export function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  /** Seconds, to stagger siblings. */
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: RISE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={IN_VIEW}
      transition={{ duration: RISE_DURATION, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
