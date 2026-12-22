'use client';

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import Image from 'next/image';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { COMPLEMENTARY_PROGRAMMES_TITLE } from '@/lib/programmeContent';

type SlideDirection = 'next' | 'previous';

interface HeroSlide {
  headline: string;
  accentHeadline: string;
  headlineRest: string;
  description: string;
  cta: string;
  href: string;
  imageAlt: string;
  imageSrc: string;
}

const slides: HeroSlide[] = [
  {
    headline: 'Every potential deserves a chance to shine.',
    accentHeadline: 'Every potential',
    headlineRest: 'deserves a chance to shine.',
    description:
      'Education for vulnerable children, especially children with special needs, is at the heart of our work.',
    cta: 'Discover Our Mission',
    href: '/who-we-are',
    imageAlt: 'Pupils and staff gather for an outdoor school assembly.',
    imageSrc: '/images/programmes/school-gathering.jpg',
  },
  {
    headline: 'Opening doors to brighter futures.',
    accentHeadline: 'Opening doors',
    headlineRest: 'to brighter futures.',
    description:
      'We create inclusive learning opportunities that help children reach their full potential.',
    cta: 'Explore Our Schools',
    href: '/what-we-do/education',
    imageAlt: 'Children in school uniforms play outdoors at school.',
    imageSrc: '/images/programmes/pupils-playing-at-school.jpg',
  },
  {
    headline: 'Supporting children and communities.',
    accentHeadline: 'Supporting children',
    headlineRest: 'and communities.',
    description:
      'WASH, the food project in development, and community outreach complement our education work.',
    cta: `Explore ${COMPLEMENTARY_PROGRAMMES_TITLE}`,
    href: '/what-we-do/other-programs',
    imageAlt: 'Children and adults perform a cultural dance outdoors.',
    imageSrc: '/images/programmes/community-cultural-dance.jpg',
  },
];

export function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('next');
  const swipeStart = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const slide = slides[activeIndex];
  const isAutoplayActive =
    !isHovered && !isFocused && !isPaused && !prefersReducedMotion;

  useEffect(() => {
    if (!window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener?.('change', updatePreference);
    return () => mediaQuery.removeEventListener?.('change', updatePreference);
  }, []);

  useEffect(() => {
    if (!isAutoplayActive) return;

    const interval = window.setInterval(() => {
      setSlideDirection('next');
      setActiveIndex((index) => (index + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [activeIndex, isAutoplayActive]);

  if (!slide) {
    throw new Error(`Hero carousel slide index ${activeIndex} is out of range.`);
  }

  const showSlide = (index: number, direction?: SlideDirection) => {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === activeIndex) return;

    const forwardDistance = (nextIndex - activeIndex + slides.length) % slides.length;
    setSlideDirection(
      direction ?? (forwardDistance <= slides.length / 2 ? 'next' : 'previous')
    );
    setActiveIndex(nextIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showSlide(activeIndex - 1, 'previous');
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(activeIndex + 1, 'next');
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest('a, button')) return;

    swipeStart.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || start.pointerId !== event.pointerId) return;

    const distanceX = event.clientX - start.x;
    const distanceY = event.clientY - start.y;
    if (
      !Number.isFinite(distanceX) ||
      !Number.isFinite(distanceY) ||
      Math.abs(distanceX) < 48 ||
      Math.abs(distanceX) < Math.abs(distanceY) * 1.25
    ) {
      return;
    }

    const direction = distanceX < 0 ? 'next' : 'previous';
    showSlide(activeIndex + (direction === 'next' ? 1 : -1), direction);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <section
      aria-label="Homepage highlights"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        swipeStart.current = null;
      }}
      className="home-hero touch-pan-y relative isolate overflow-hidden bg-[var(--color-bg-dark)] outline-none focus-visible:outline focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-[color:var(--focus-ring-color)] focus-visible:outline-offset-[-4px]"
    >
      {slides.map((item, index) => (
        <div
          key={item.headline}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-[600ms] ease-in-out motion-reduce:transition-none ${
            index === activeIndex
              ? `z-[-19] opacity-100 ${
                  slideDirection === 'next'
                    ? 'hero-image-enter-next'
                    : 'hero-image-enter-previous'
                }`
              : 'z-[-20] opacity-0'
          }`}
        >
          <Image
            src={item.imageSrc}
            alt=""
            fill
            sizes="100vw"
            quality={85}
            loading={index === activeIndex ? 'eager' : 'lazy'}
            fetchPriority={index === activeIndex ? 'high' : undefined}
            className="object-cover object-center"
          />
        </div>
      ))}
      <div
        role="img"
        aria-label={slide.imageAlt}
        className="sr-only"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,253,248,0.08)_0%,rgba(255,253,248,0.02)_58%,rgba(233,160,33,0.10)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(14,35,65,0.16),transparent_55%,rgba(233,160,33,0.05))]"
      />

      <div className="mx-auto flex min-h-[inherit] w-full max-w-[var(--container-wide)] flex-col justify-end px-[var(--container-padding-mobile)] pb-16 pt-12 tablet:px-[var(--container-padding-tablet)] tablet:pb-20 desktop:pb-24">
        <div
          key={activeIndex}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${slides.length}`}
          aria-live="polite"
          className={`relative max-w-[690px] overflow-hidden rounded-[var(--radius-lg)] border border-white/70 bg-[rgba(255,253,248,0.94)] px-6 py-7 shadow-[0_20px_60px_rgba(14,35,65,0.22)] backdrop-blur-sm tablet:px-9 tablet:py-9 desktop:px-11 desktop:py-10 ${
            slideDirection === 'next'
              ? 'hero-content-enter-next'
              : 'hero-content-enter-previous'
          }`}
        >
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-2">
            <span className="absolute inset-x-0 top-0 h-1/3 bg-[var(--color-accent-green)]" />
            <span className="absolute inset-x-0 top-1/3 h-1/3 bg-[var(--color-accent-gold)]" />
            <span className="absolute inset-x-0 top-2/3 h-1/3 bg-[var(--color-accent-red)]" />
          </div>
          <div
            aria-hidden="true"
            className="mb-5 flex items-center gap-2"
          >
            <span className="h-1.5 w-10 rounded-full bg-[var(--color-accent-green)]" />
            <span className="h-1.5 w-6 rounded-full bg-[var(--color-accent-gold)]" />
            <span className="h-1.5 w-6 rounded-full bg-[var(--color-accent-red)]" />
          </div>
          <h1 className="mb-5 max-w-[610px] font-[var(--font-heading)] text-[34px] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-accent-navy)] tablet:text-[44px] desktop:mb-6 desktop:text-[56px] wide:text-[64px]">
            <span className={
              activeIndex === 0
                ? 'text-[var(--color-accent-green)]'
                : activeIndex === 1
                  ? 'text-[var(--color-accent-red)]'
                  : 'text-[var(--color-accent-gold)]'
            } style={{ color: activeIndex === 0 ? 'var(--color-accent-green)' : activeIndex === 1 ? 'var(--color-accent-red)' : '#8a6820' }}>
              {slide.accentHeadline}
            </span>{' '}
            {slide.headlineRest}
          </h1>
          <p className="mb-0 max-w-[560px] font-[var(--font-body)] text-base leading-[1.75] text-[var(--color-text-secondary)] tablet:text-lg">
            {slide.description}
          </p>
          <div className="mt-7 tablet:mt-9">
            <ButtonLink
              href={slide.href}
              variant="primary"
              className="group gap-3 !rounded-full !border-[var(--color-accent-red)] !bg-[var(--color-accent-red)] !px-5 !py-3 !text-sm !text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:!bg-[#a62c23] hover:!shadow-[0_12px_28px_rgba(0,0,0,0.28)] tablet:!px-6 tablet:!text-base"
            >
              {slide.cta}
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-[var(--transition-std)] [@media(hover:hover)]:group-hover:translate-x-1 motion-reduce:transition-none"
              >
                <path
                  d="M3.75 10h12.5m0 0-5-5m5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </ButtonLink>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Carousel controls"
        className="absolute inset-x-0 bottom-5 mx-auto flex w-full max-w-[var(--container-max)] items-center justify-between px-[var(--container-padding-mobile)] tablet:bottom-7 tablet:px-[var(--container-padding-tablet)]"
      >
        <div role="group" aria-label="Choose a slide" className="flex items-center gap-2">
          {slides.map((item, index) => (
            <button
              key={item.headline}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => showSlide(index)}
              className={`relative h-3 overflow-hidden rounded-full transition-[width,background-color] duration-[var(--transition-std)] motion-reduce:transition-none focus-visible:outline focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-white focus-visible:outline-offset-2 ${
                index === activeIndex
                  ? 'w-8 bg-white'
                  : 'w-3 bg-white/55 hover:bg-white/85'
              }`}
            >
              {index === activeIndex && (
                <span
                  key={activeIndex}
                  aria-hidden="true"
                  className="hero-indicator-progress absolute inset-0 rounded-full bg-[var(--color-brand)]"
                  style={{
                    animationPlayState: isAutoplayActive ? 'running' : 'paused',
                  }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={isPaused ? 'Play carousel' : 'Pause carousel'}
            aria-pressed={isPaused}
            onClick={() => setIsPaused((paused) => !paused)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/55 text-white transition-[background-color,transform] duration-[var(--transition-std)] hover:bg-white/15 active:scale-95 motion-reduce:transition-none focus-visible:outline focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-white focus-visible:outline-offset-2"
          >
            {isPaused ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
                <path d="m8 5 11 7-11 7V5Z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
                <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => showSlide(activeIndex - 1, 'previous')}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/55 text-white transition-colors duration-[var(--transition-std)] hover:bg-white/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
              <path d="M19 12H5m0 0 7 7m-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => showSlide(activeIndex + 1, 'next')}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/55 text-white transition-colors duration-[var(--transition-std)] hover:bg-white/15 motion-reduce:transition-none focus-visible:outline focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-white focus-visible:outline-offset-2"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
              <path d="M5 12h14m0 0-7-7m7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
