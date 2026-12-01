import { useId } from 'react';
import { Link } from 'react-router';
import { pick, useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import { responsiveImage } from '@/lib/image';
import type { Category } from '@/types/catalog';
import { Container } from '@/components/ui/Container';
import { SiteImage } from '@/components/ui/SiteImage';
import { SectionHeading } from '@/components/ui/States';
import { FadeIn } from '@/components/motion/FadeIn';

const SIZES = '(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 14rem';

/**
 * Home "Collections" (D-053, replaces the D-028 ring): an arcade of arched windows, one per
 * category. A swipeable row on phones (snap); from `sm` a centred wrap of 3 / 4 / 5 per row, so an
 * incomplete last row sits in the middle. Hover or focus: the photograph
 * eases in by 3% and a gold arch is drawn inside the frame. Nothing moves on its own.
 */
export function CollectionsArcade({ categories }: { categories: Category[] }) {
  const { locale } = useLocale();
  const t = useT();
  const headingId = useId();
  if (categories.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="bg-white">
      <Container className="py-section">
        <SectionHeading
          id={headingId}
          title={t('home', 'collections')}
          action={
            <Link to={paths.shop(locale)} className="link-draw text-sm font-medium text-primary">
              {t('home', 'viewAll')}
            </Link>
          }
        />
        <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-12 sm:overflow-visible sm:px-0">
          {categories.map((category, i) => {
            const name = pick(category, 'name', locale);
            const count = category.productCount;
            return (
              <li
                key={category.id}
                className="w-56 shrink-0 snap-start sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)] xl:w-[calc((100%-6rem)/5)]"
              >
                <FadeIn delay={Math.min(i, 5) * 0.06}>
                  <Link
                    to={paths.category(locale, category.slug)}
                    className="group block text-center"
                  >
                    <div className="relative aspect-3/4 overflow-hidden rounded-t-full bg-primary">
                      {category.imageUrl ? (
                        <img
                          {...responsiveImage(category.imageUrl, SIZES, 640, 320)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
                        />
                      ) : (
                        <SiteImage
                          name="collection-fallback"
                          alt=""
                          sizes={SIZES}
                          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
                        />
                      )}
                      <span
                        className="pointer-events-none absolute inset-2.5 rounded-t-full border border-transparent transition-colors duration-500 group-hover:border-accent group-focus-visible:border-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-display-4 text-primary">
                      <span className="link-draw">{name}</span>
                    </h3>
                    <p className="mt-1.5 text-sm text-muted tabular-nums">
                      {t('home', count <= 1 ? 'collectionCountOne' : 'collectionCountMany', {
                        count,
                      })}
                    </p>
                  </Link>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
