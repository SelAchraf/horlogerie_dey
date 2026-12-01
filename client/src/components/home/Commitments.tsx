import { useId } from 'react';
import { useT } from '@/lib/i18n';
import { Container } from '@/components/ui/Container';
import { FadeIn } from '@/components/motion/FadeIn';

export interface Commitment {
  title: string;
  text: string;
  link: { href: string; label: string } | null;
}

/** Roman numerals are ornament only; the list order already carries the sequence. */
const NUMERALS = ['I', 'II', 'III', 'IV'];

/**
 * The store's commitments (D-053): numbered I, II, III between a double gold rule, like the
 * articles of a charter. Columns from `sm`, separated by hairlines; stacked on phones.
 */
export function Commitments({ items }: { items: Commitment[] }) {
  const t = useT();
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="bg-surface">
      <Container className="py-section">
        <h2
          id={headingId}
          className="text-center text-xs font-medium tracking-[0.24em] text-muted uppercase"
        >
          {t('home', 'commitments')}
        </h2>
        <ol className="mt-8 grid divide-y divide-line border-y-[3px] border-double border-accent sm:grid-cols-3 sm:divide-y-0">
          {items.map(({ title, text, link }, i) => (
            <li
              key={title}
              className="px-2 py-9 text-center sm:border-s sm:border-line sm:px-8 sm:py-12 sm:first:border-s-0"
            >
              <FadeIn delay={i * 0.08}>
                <span
                  className="block font-display text-2xl text-primary"
                  dir="ltr"
                  aria-hidden="true"
                >
                  {NUMERALS[i]}
                </span>
                <h3 className="mt-3 font-display text-display-4 text-primary">{title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">{text}</p>
                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw mt-3 inline-block text-sm font-medium text-primary"
                  >
                    {link.label}
                  </a>
                )}
              </FadeIn>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
