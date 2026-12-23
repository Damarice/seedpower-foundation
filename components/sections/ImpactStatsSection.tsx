'use client';

/**
 * ImpactStatsSection — homepage impact statistics section.
 * Figures animate once when the section enters the viewport.
 */
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/layout/Container';
import type { ImpactCardProps } from '@/components/composite/ImpactCard';

interface ImpactStatsSectionProps {
  /** Array of confirmed statistics to display */
  stats: ImpactCardProps[];
  /** Accessible name for this statistics region */
  ariaLabel?: string;
}

function getTargetValue(figure: string): number {
  const digits = figure.replace(/[^\d]/g, '');
  const value = Number(digits);

  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`Invalid impact statistic figure: "${figure}".`);
  }

  return value;
}

export function ImpactStatsSection({
  stats,
  ariaLabel = 'Our impact',
}: ImpactStatsSectionProps) {
  const hasThreeStats = stats.length === 3;
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) setProgress(1);
    };

    mediaQuery.addEventListener?.('change', updatePreference);
    return () => mediaQuery.removeEventListener?.('change', updatePreference);
  }, []);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === 'undefined' ||
      typeof window.requestAnimationFrame !== 'function'
    ) {
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setProgress(0);
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!hasEnteredViewport || prefersReducedMotion) return;

    const duration = 1800;
    let frameId = 0;
    let startTime: number | undefined;

    const animate = (timestamp: number) => {
      startTime ??= timestamp;
      const linearProgress = Math.min((timestamp - startTime) / duration, 1);
      setProgress(1 - (1 - linearProgress) ** 3);

      if (linearProgress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [hasEnteredViewport, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className="home-impact-stats border-y border-[var(--color-border)] bg-[var(--color-bg-warm)] py-8 tablet:py-10 desktop:py-12"
    >
      <Container>
        <div className="mb-5 flex items-center gap-4 tablet:mb-7">
          <p className="shrink-0 font-[var(--font-body)] text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--color-brand)]">
            Our Impact
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-border)]" />
        </div>
        <div
          className={`grid gap-y-7 px-2 py-4 tablet:gap-y-8 tablet:px-5 tablet:py-6 ${
            hasThreeStats
              ? 'grid-cols-3 gap-x-0 tablet:flex tablet:items-stretch'
              : 'grid-cols-2 gap-x-4 tablet:gap-x-8 desktop:grid-cols-4'
          }`}
        >
          {stats.map((stat, index) => {
            const target = getTargetValue(stat.figure);
            const currentValue =
              progress === 1
                ? target
                : Math.floor(target * progress);
            const formattedValue = stat.figure.includes(',')
              ? new Intl.NumberFormat('en-US').format(currentValue)
              : String(currentValue);
            const approximation = stat.figure.startsWith('~') ? '~' : '';

            return (
              <div
                key={stat.label}
                className={`impact-stat flex min-w-0 flex-col items-center px-1 text-center tablet:px-3 ${
                  hasThreeStats ? 'tablet:flex-1' : ''
                } ${
                  index > 0 ? 'border-l border-[var(--color-border)]' : ''
                }`}
              >
                <p
                  data-testid={`impact-counter-${stat.figure.replace(/[^\w]/g, '')}`}
                  className={`mb-0 font-[var(--font-heading)] text-[26px] font-bold leading-none tracking-tight tabular-nums tablet:text-[36px] desktop:text-[40px] ${
                    index % 4 === 0
                      ? 'text-[var(--color-accent-green)]'
                      : index % 4 === 1
                        ? 'text-[var(--color-accent-gold)]'
                        : index % 4 === 2
                          ? 'text-[var(--color-accent-red)]'
                          : 'text-[var(--color-accent-blue)]'
                  }`}
                >
                  <span className="sr-only">{stat.figure}</span>
                  <span aria-hidden="true">
                    {approximation}
                    {formattedValue}
                  </span>
                </p>
                <p className="mt-2 max-w-[220px] font-[var(--font-body)] text-[10px] font-semibold uppercase leading-snug tracking-[0.06em] text-[var(--color-text-secondary)] tablet:text-xs">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
