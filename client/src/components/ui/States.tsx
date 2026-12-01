import type { ReactNode } from 'react';
import { Ornament } from './Ornament';

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border border-line bg-white/60 px-6 py-16 text-center sm:py-20">
      <p className="mx-auto max-w-xl font-display text-display-4 text-primary">{title}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}

export function SectionHeading({
  title,
  action,
  id,
  eyebrow,
}: {
  title: string;
  action?: ReactNode;
  /** Lets the surrounding section point at its heading with aria-labelledby. */
  id?: string;
  /** A short label above the title (small capitals in French). */
  eyebrow?: string;
}) {
  // Heritage heading (D-053): centred title over the crown ornament, the action beneath it.
  return (
    <div className="mb-12 text-center sm:mb-14">
      {eyebrow && (
        <p className="mb-3 text-xs font-medium tracking-[0.24em] text-muted uppercase">{eyebrow}</p>
      )}
      <h2 id={id} className="font-display text-display-3 text-primary">
        {title}
      </h2>
      <Ornament className="mt-5" />
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
