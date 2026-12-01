import { Link } from 'react-router';
import { pick, useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import type { Product } from '@/types/catalog';
import { isNewProduct } from '@/features/catalog/new-product';
import { PriceTag } from './PriceTag';
import { responsiveImage } from '@/lib/image';

/** The card has no entrance of its own; the grid animates it (D-032). */
export function ProductCard({ product }: { product: Product }) {
  const { locale } = useLocale();
  const t = useT();
  const image = product.images[0];
  const name = pick(product, 'name', locale);
  const hasRange = product.variants.length > 1;

  // Heritage card (D-053): a white plate with a gold inner frame drawn on hover or focus, the
  // photograph easing in by 2%, and centred text under it. No lift, no shadow.
  return (
    <article className="group text-center">
      <Link to={paths.product(locale, product.slug)} className="block">
        <div className="relative aspect-4/5 overflow-hidden border border-line bg-white">
          {image ? (
            <img
              {...responsiveImage(
                image.url,
                '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw',
                960,
                320,
              )}
              alt={pick(image, 'alt', locale) ?? name}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out-soft group-focus-within:scale-[1.02] group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-sm text-muted">
              {t('product', 'noImage')}
            </div>
          )}
          <span
            className="pointer-events-none absolute inset-2 border border-transparent transition-colors duration-500 group-focus-within:border-accent group-hover:border-accent"
            aria-hidden="true"
          />
          {/* One badge at most, top start corner over the photo: "Épuisé" wins over "Nouveau" (D-038). */}
          {!product.inStock ? (
            <span className="absolute inset-s-3 top-3 border border-line bg-surface px-2.5 py-1 text-[11px] font-medium tracking-wider text-ink uppercase">
              {t('product', 'outOfStock')}
            </span>
          ) : (
            isNewProduct(product.publishedAt) && (
              <span className="absolute inset-s-3 top-3 border border-accent bg-primary px-2.5 py-1 text-[11px] font-medium tracking-wider text-accent-soft uppercase">
                {t('product', 'newBadge')}
              </span>
            )
          )}
        </div>
        <div className="mt-5 space-y-1.5 px-1">
          {product.brand && (
            <p className="text-[11px] tracking-[0.22em] text-muted uppercase">
              {product.brand.name}
            </p>
          )}
          <h3 className="font-display text-xl leading-snug text-primary sm:text-[1.3125rem]">
            <span className="link-draw">{name}</span>
          </h3>
          <PriceTag amount={product.priceFrom} from={hasRange} className="text-[0.9375rem]" />
        </div>
      </Link>
    </article>
  );
}
