import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_OUT, IN_VIEW } from '@/components/motion/ease';

/**
 * The heritage divider (D-053): two gold hairlines meeting the crown in the middle. Decorative
 * only (hidden from assistive tech). The first time it is seen, the lines draw outwards from the
 * crown; under reduced motion they are simply there.
 */
export function Ornament({
  className = '',
  width = 'w-48',
}: {
  className?: string;
  width?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, IN_VIEW);
  const reduce = useReducedMotion();
  const line = (origin: string) => (
    <motion.span
      className={`h-px flex-1 bg-accent ${origin}`}
      initial={reduce ? false : { scaleX: 0 }}
      animate={{ scaleX: reduce || seen ? 1 : 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    />
  );
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`mx-auto flex items-center gap-3 ${width} ${className}`}
    >
      {/* Each line grows from the crown's side, in both reading directions. */}
      {line('ltr:origin-right rtl:origin-left')}
      <img src="/brand/dey-crown-gold.png" alt="" width={336} height={207} className="h-3 w-auto" />
      {line('ltr:origin-left rtl:origin-right')}
    </div>
  );
}
