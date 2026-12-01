import { motion, useReducedMotion } from 'framer-motion';
import { useLocale, useT } from '@/lib/i18n';
import { paths } from '@/lib/paths';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { SiteImage } from '@/components/ui/SiteImage';
import { FadeIn } from '@/components/motion/FadeIn';
import { EASE_SOFT } from '@/components/motion/ease';

/**
 * Home first screen (D-053, amended 2026-12-01): the house photograph (a cognac strap on navy
 * felt) fills the whole section. A deep-navy scrim keeps the copy legible: on phones it fades from
 * the top, where the copy sits, so the strap shows below the button; from `lg` it fades from the
 * reading start (left in French, right in Arabic). Entrance: the copy rises line by line while the
 * photograph settles from a 4% zoom; under reduced motion everything is shown at once.
 */
export function HomeHero() {
  const { locale } = useLocale();
  const t = useT();
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-168 overflow-hidden bg-primary-deep text-surface sm:min-h-184 lg:min-h-160 lg:items-center">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE_SOFT }}
      >
        <SiteImage
          name="hero-home"
          alt={t('images', 'hero')}
          sizes="100vw"
          priority
          className="size-full object-cover object-[50%_85%] lg:object-[50%_72%]"
        />
      </motion.div>
      {/* Legibility scrim: deep navy behind the copy, clear over the strap. */}
      <div
        className="absolute inset-0 -z-10 bg-linear-to-b from-primary-deep/95 via-primary-deep/80 via-55% to-primary-deep/10 lg:bg-linear-to-r lg:from-primary-deep/95 lg:via-primary-deep/70 lg:via-45% lg:to-primary-deep/0 rtl:lg:bg-linear-to-l"
        aria-hidden="true"
      />

      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-start">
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
              className="mx-auto mt-8 block h-1.25 w-24 border-y border-accent lg:mx-0"
              aria-hidden="true"
            />
            <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-surface/85 sm:text-lg lg:mx-0">
              {t('home', 'heroSubtitle')}
            </p>
          </FadeIn>
          <FadeIn delay={0.3} className="mt-10 [&_a]:w-full sm:[&_a]:w-auto">
            <ButtonLink to={paths.shop(locale)} variant="accent">
              {t('home', 'heroCta')}
            </ButtonLink>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
