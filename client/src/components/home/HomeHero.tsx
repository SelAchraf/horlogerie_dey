import { motion, useReducedMotion } from 'framer-motion';
import { useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { SiteImage } from '@/components/ui/SiteImage';
import { FadeIn } from '@/components/motion/FadeIn';
import { EASE_SOFT } from '@/components/motion/ease';

/**
 * Home first screen (D-053): a navy frontispiece. The copy sits at the reading start, the house
 * photograph stands in an arched frame (the arches of the Casbah) ringed by a gold hairline.
 * Entrance: the copy rises line by line while the photograph settles from a 4% zoom; under
 * reduced motion everything is shown at once. Stacked on phones, copy first.
 */
export function HomeHero() {
  const { locale } = useLocale();
  const t = useT();
  const reduce = useReducedMotion();

  return (
    <section className="overflow-hidden bg-primary-deep text-surface">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="text-center lg:col-span-6 lg:text-start">
          <FadeIn>
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.28em] text-accent uppercase">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {t('home', 'heroEyebrow')}
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="mt-6 font-display text-display-1 text-balance">
              {t('home', 'heroTitle')}
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            {/* Double gold rule, the house's signature line. */}
            <span
              className="mx-auto mt-8 block h-[5px] w-24 border-y border-accent lg:mx-0"
              aria-hidden="true"
            />
            <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-surface/80 sm:text-lg lg:mx-0">
              {t('home', 'heroSubtitle')}
            </p>
          </FadeIn>
          <FadeIn delay={0.3} className="mt-10 [&_a]:w-full sm:[&_a]:w-auto">
            <ButtonLink to={paths.shop(locale)} variant="accent">
              {t('home', 'heroCta')}
            </ButtonLink>
          </FadeIn>
        </div>

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-[17rem] sm:max-w-sm lg:max-w-md">
            <span
              className="absolute -inset-3 rounded-t-full border border-accent/60 sm:-inset-4"
              aria-hidden="true"
            />
            <motion.div
              className="relative aspect-4/5 overflow-hidden rounded-t-full bg-primary"
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: EASE_SOFT }}
            >
              <SiteImage
                name="hero-home"
                alt={t('images', 'hero')}
                sizes="(min-width: 1024px) 28rem, (min-width: 640px) 24rem, 17rem"
                priority
                className="size-full object-cover object-[60%_55%]"
              />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
