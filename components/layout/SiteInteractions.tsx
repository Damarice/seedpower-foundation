'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export function SiteInteractions() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLSpanElement>(null);
  const backToTopButtonRef = useRef<HTMLButtonElement>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const shouldShowBackToTop = window.scrollY > 640;
      const backToTopButton = backToTopButtonRef.current;
      if (
        !shouldShowBackToTop &&
        backToTopButton &&
        document.activeElement === backToTopButton
      ) {
        backToTopButton.blur();
      }
      setShowBackToTop((current) =>
        current === shouldShowBackToTop ? current : shouldShowBackToTop
      );
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [pathname]);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === 'undefined' ||
      typeof Element.prototype.animate !== 'function'
    ) {
      return;
    }

    const main = document.getElementById('main-content');
    if (!main) return;

    const targets = new Set<HTMLElement>();
    const revealDelays = new WeakMap<HTMLElement, number>();
    main.querySelectorAll<HTMLElement>(':scope > section').forEach((target) =>
      targets.add(target)
    );

    main.querySelectorAll<HTMLElement>('.grid').forEach((grid) => {
      Array.from(grid.children).forEach((child, index) => {
        if (!(child instanceof HTMLElement)) return;
        if (child.matches('article, li')) {
          revealDelays.set(child, Math.min(index * 70, 280));
          targets.add(child);
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          const delay = revealDelays.get(target) ?? 0;
          target.animate(
            [
              { opacity: 0, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 420,
              delay,
              easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
              fill: 'both',
            }
          );
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
      >
        <span
          ref={progressRef}
          className="block h-full origin-left scale-x-0 bg-[var(--color-brand)]"
        />
      </div>
      <button
        ref={backToTopButtonRef}
        type="button"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={scrollToTop}
        className={[
          'fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center',
          'rounded-full bg-[var(--color-brand)] text-white shadow-[var(--shadow-card)]',
          'transition-[opacity,transform,background-color] duration-[var(--transition-std)]',
          'hover:bg-[var(--color-brand-hover)] focus-visible:outline focus-visible:outline-2',
          'focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)]',
          'motion-reduce:transition-none',
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0',
        ].join(' ')}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path
            d="M12 19V5m0 0-6 6m6-6 6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  );
}
