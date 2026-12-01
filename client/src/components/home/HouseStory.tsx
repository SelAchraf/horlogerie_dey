import { useId } from 'react';
import { MapPin } from 'lucide-react';
import { pick, useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import { mapsUrl } from '@/lib/store-contact';
import type { StoreSettings } from '@/types/catalog';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { FadeIn } from '@/components/motion/FadeIn';

/**
 * The house's story (D-053): the gold emblem and a short text in a plate framed by a double gold
 * rule, on navy. Shows the shop's address (boutique sales, D-034) when the settings have one, and
 * a link to the About page while it is published. Last section of the home page.
 */
export function HouseStory({
  settings,
  aboutPublished,
}: {
  settings: StoreSettings | null;
  aboutPublished: boolean;
}) {
  const { locale } = useLocale();
  const t = useT();
  const headingId = useId();
  const address = settings ? pick(settings, 'address', locale) : null;
  const maps = mapsUrl(settings, address);

  return (
    <section data-flush-end aria-labelledby={headingId} className="bg-primary text-surface">
      <Container className="py-section">
        <FadeIn className="mx-auto grid max-w-5xl items-center gap-10 border-[3px] border-double border-accent/70 px-6 py-12 sm:px-12 sm:py-16 md:grid-cols-[auto_1fr] md:gap-16">
          <Logo emblem tone="dark" alt="" className="mx-auto h-32 sm:h-44" />
          <div className="text-center md:text-start">
            <p className="text-xs font-medium tracking-[0.24em] text-accent uppercase">
              {t('home', 'storyEyebrow')}
            </p>
            <h2 id={headingId} className="mt-3 font-display text-display-3">
              {t('home', 'storyTitle')}
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-surface/80 md:mx-0">
              {t('home', 'storyText')}
            </p>
            {address && maps && (
              <div className="mt-8">
                <p className="text-xs font-medium tracking-[0.24em] text-accent uppercase">
                  {t('home', 'visitUs')}
                </p>
                <a
                  href={maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${address} — ${t('footer', 'openInMaps')}`}
                  className="mt-2 inline-flex items-start gap-2 text-sm leading-relaxed"
                >
                  <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="link-draw">{address}</span>
                </a>
              </div>
            )}
            {aboutPublished && (
              <ButtonLink
                to={paths.page(locale, 'ABOUT')}
                variant="accent"
                className="mt-8 w-full sm:w-auto"
              >
                {t('home', 'storyAbout')}
              </ButtonLink>
            )}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
