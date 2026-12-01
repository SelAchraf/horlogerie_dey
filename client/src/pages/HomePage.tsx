import { Link, useLoaderData, useRouteLoaderData } from 'react-router';
import { useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { Brand, Product } from '@/types/catalog';
import type { LayoutData } from '@/components/layout/SiteLayout';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/States';
import { ProductGrid } from '@/components/product/ProductGrid';
import { BrandRegistry } from '@/components/home/BrandRegistry';
import { CollectionsArcade } from '@/components/home/CollectionsArcade';
import { Commitments, type Commitment } from '@/components/home/Commitments';
import { HomeHero } from '@/components/home/HomeHero';
import { HouseStory } from '@/components/home/HouseStory';
import { whatsappUrl } from '@/lib/store-contact';

export interface HomeData {
  /** Featured products, or the newest ones when none is featured (D-038). */
  selection: Product[];
  /** Active brands that have a logo; the brand band is skipped when empty. */
  brands: (Brand & { imageUrl: string })[];
}

export function HomePage() {
  const { selection, brands } = useLoaderData() as HomeData;
  const { categories, settings, pages } = useRouteLoaderData('layout') as LayoutData;
  const { locale } = useLocale();
  const t = useT();
  usePageMeta(t('nav', 'home'), t('meta', 'tagline'));

  // WhatsApp is a contact channel only (D-034): orders go through the website checkout.
  const whatsapp = whatsappUrl(settings?.whatsappNumber);
  const commitments: Commitment[] = [
    { title: t('home', 'trustCod'), text: t('home', 'trustCodText'), link: null },
    {
      title: t('home', 'trustContact'),
      text: t('home', 'trustContactText'),
      link: whatsapp ? { href: whatsapp, label: t('home', 'trustContactLink') } : null,
    },
    { title: t('home', 'trustDelivery'), text: t('home', 'trustDeliveryText'), link: null },
  ];

  // Composition (D-053): frontispiece, commitments, collections, selection, brands, the house.
  return (
    <>
      <HomeHero />
      <Commitments items={commitments} />
      <CollectionsArcade categories={categories} />

      {selection.length > 0 && (
        <section>
          <Container className="py-section">
            <SectionHeading
              title={t('home', 'featured')}
              action={
                <Link
                  to={paths.shop(locale)}
                  className="link-draw text-sm font-medium text-primary"
                >
                  {t('home', 'viewAll')}
                </Link>
              }
            />
            <ProductGrid products={selection} />
          </Container>
        </section>
      )}

      <BrandRegistry brands={brands} />
      <HouseStory settings={settings} aboutPublished={pages.some((p) => p.key === 'ABOUT')} />
    </>
  );
}
