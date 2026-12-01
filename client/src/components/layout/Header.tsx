import { useState } from 'react';
import { Menu, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import type { PageKey } from '@/types/catalog';
import { useCart } from '@/features/cart/useCart';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileNav } from './MobileNav';
import { NavDropdown } from './NavDropdown';
import { buildStoreNav } from './storeNav';

export function Header({ publishedPages }: { publishedPages: PageKey[] }) {
  const { locale } = useLocale();
  const t = useT();
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  const { pathname, search } = useLocation();
  const items = buildStoreNav(
    locale,
    (key) => t('nav', key),
    pathname,
    search,
    publishedPages.includes('ABOUT'),
  );

  const cartLabel = `${t('cart', 'openCart')} (${t(
    'cart',
    count === 1 ? 'itemsCount' : 'itemsCountPlural',
    { count },
  )})`;

  // Heritage header (D-053): one symmetric row over a double gold rule. Menu at the reading start,
  // the crown lockup in the centre, language and cart at the end.
  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-double border-accent bg-surface">
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 sm:h-20">
        <div className="flex items-center">
          <button
            type="button"
            className="-ms-2.5 p-2.5 text-primary lg:hidden"
            aria-label={t('nav', 'openMenu')}
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label={t('nav', 'menu')}>
            {items.map((item) =>
              item.children ? (
                <NavDropdown key={item.label} item={item} />
              ) : (
                <Link
                  key={item.to}
                  to={item.to!}
                  aria-current={item.current}
                  className={`link-draw py-1 text-sm tracking-wide transition-colors hover:text-primary ${item.current ? 'text-primary' : 'text-ink'}`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <Link
          to={paths.home(locale)}
          className="transition-opacity hover:opacity-80"
          aria-label={t('meta', 'siteName')}
        >
          <Logo alt="" size="md" />
        </Link>

        <div className="flex items-center justify-end gap-2 sm:gap-5">
          <LanguageSwitcher className="hidden lg:inline" />
          <Link
            to={paths.cart(locale)}
            className="relative -me-2.5 p-2.5 text-primary transition-colors hover:text-primary-deep"
            aria-label={cartLabel}
          >
            <ShoppingBag className="size-6" aria-hidden="true" />
            {count > 0 && (
              <span
                className="absolute inset-e-0 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-semibold text-primary tabular-nums ring-2 ring-surface"
                aria-hidden="true"
              >
                {count > 99 ? '99+' : count}
              </span>
            )}
          </Link>
        </div>
      </Container>
      <MobileNav open={open} onClose={() => setOpen(false)} items={items} />
    </header>
  );
}
