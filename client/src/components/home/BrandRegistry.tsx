import { useId } from 'react';
import { Link } from 'react-router';
import { useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import { cdnImage } from '@/lib/image';
import type { Brand } from '@/types/catalog';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/States';

type LogoBrand = Brand & { imageUrl: string };

/**
 * "Our brands" (D-053, replaces the D-028 marquee): a still register of logos in hairline cells,
 * like a ledger. Logos rest in grey and come to full colour on hover or focus; each opens the shop
 * filtered by that brand. Nothing moves on its own, so there is no reduced-motion variant.
 */
export function BrandRegistry({ brands }: { brands: LogoBrand[] }) {
  const { locale } = useLocale();
  const t = useT();
  const headingId = useId();
  if (brands.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="bg-white">
      <Container className="py-section">
        <SectionHeading id={headingId} title={t('home', 'brands')} />
        {/* The list draws the start and top hairlines, each cell its end and bottom ones. */}
        <ul className="grid grid-cols-2 border-s border-t border-line sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <li key={brand.id} className="border-e border-b border-line">
              <Link
                to={`${paths.shop(locale)}?brand=${encodeURIComponent(brand.slug)}`}
                className="group flex h-24 items-center justify-center p-5 transition-colors duration-300 hover:bg-surface focus-visible:bg-surface focus-visible:outline-offset-[-3px] sm:h-28"
              >
                <img
                  src={cdnImage(brand.imageUrl, 320)}
                  alt={brand.name}
                  width={160}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-28 object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 sm:h-12 sm:w-32"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
