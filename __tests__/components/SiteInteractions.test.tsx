import React from 'react';
import { act, fireEvent, render } from '@testing-library/react';
import { SiteInteractions } from '@/components/layout/SiteInteractions';

jest.mock('next/navigation', () => ({ usePathname: () => '/' }));

describe('SiteInteractions', () => {
  const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');
  const originalInnerHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');
  const originalScrollHeight = Object.getOwnPropertyDescriptor(
    document.documentElement,
    'scrollHeight'
  );
  const originalScrollTo = Object.getOwnPropertyDescriptor(window, 'scrollTo');
  const originalMatchMedia = Object.getOwnPropertyDescriptor(window, 'matchMedia');

  afterEach(() => {
    for (const [target, key, descriptor] of [
      [window, 'scrollY', originalScrollY],
      [window, 'innerHeight', originalInnerHeight],
      [document.documentElement, 'scrollHeight', originalScrollHeight],
      [window, 'scrollTo', originalScrollTo],
      [window, 'matchMedia', originalMatchMedia],
    ] as const) {
      if (descriptor) Object.defineProperty(target, key, descriptor);
      else Reflect.deleteProperty(target, key);
    }
  });

  function installScrollMetrics(reducedMotion = false) {
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 0,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 800,
    });
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 2000,
    });
    Object.defineProperty(window, 'scrollTo', {
      configurable: true,
      value: jest.fn(),
    });
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: jest.fn().mockReturnValue({ matches: reducedMotion }),
    });
  }

  it('shows reading progress and a back-to-top control after scrolling', () => {
    installScrollMetrics();
    const { container } = render(
      <>
        <SiteInteractions />
        <main id="main-content" />
      </>
    );

    const progress = container.querySelector('span');
    const button = container.querySelector('button');
    expect(progress).toHaveStyle({ transform: 'scaleX(0)' });
    expect(button).toHaveAttribute('aria-hidden', 'true');

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 900 });
    fireEvent.scroll(window);

    expect(progress).toHaveStyle({ transform: 'scaleX(0.75)' });
    expect(button).toHaveAttribute('aria-hidden', 'false');
    expect(button).toHaveAttribute('tabindex', '0');

    fireEvent.click(button!);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });

  it('uses instant scrolling when reduced motion is preferred', () => {
    installScrollMetrics(true);
    const { container } = render(
      <>
        <SiteInteractions />
        <main id="main-content" />
      </>
    );
    const button = container.querySelector('button');

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 900 });
    fireEvent.scroll(window);
    fireEvent.click(button!);

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  });

  it('moves focus away before hiding the back-to-top control', () => {
    installScrollMetrics();
    const { container } = render(
      <>
        <SiteInteractions />
        <main id="main-content" />
      </>
    );
    const button = container.querySelector('button');

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 900 });
    fireEvent.scroll(window);
    button!.focus();

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    fireEvent.scroll(window);

    expect(button).not.toHaveFocus();
    expect(button).toHaveAttribute('aria-hidden', 'true');
  });

  it('reveals homepage sections and staggers card entrances by direction', () => {
    installScrollMetrics();

    const observerDescriptor = Object.getOwnPropertyDescriptor(
      window,
      'IntersectionObserver'
    );
    const animateDescriptor = Object.getOwnPropertyDescriptor(
      Element.prototype,
      'animate'
    );
    const observedTargets: Element[] = [];
    const animatedTargets: Element[] = [];
    const animationFrames: Keyframe[][] = [];
    const animationOptions: KeyframeAnimationOptions[] = [];
    const animations: Animation[] = [];
    let intersectionCallback: IntersectionObserverCallback | undefined;

    const observer = {
      observe: jest.fn((target: Element) => observedTargets.push(target)),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
      takeRecords: jest.fn(() => []),
      root: null,
      rootMargin: '0px',
      thresholds: [0.08],
    } as unknown as IntersectionObserver;

    const intersectionObserverMock = jest.fn().mockImplementation(
      (callback: IntersectionObserverCallback) => {
        intersectionCallback = callback;
        return observer;
      }
    );
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      value: intersectionObserverMock,
    });

    const animateMock = jest.fn(function (
      this: Element,
      keyframes: Keyframe[] | PropertyIndexedKeyframes,
      options?: number | KeyframeAnimationOptions
    ) {
      animatedTargets.push(this);
      if (Array.isArray(keyframes)) animationFrames.push(keyframes);
      if (typeof options === 'object' && options) animationOptions.push(options);
      const animation = {
        cancel: jest.fn(),
        onfinish: null,
      } as unknown as Animation;
      animations.push(animation);
      return animation;
    });
    Object.defineProperty(Element.prototype, 'animate', {
      configurable: true,
      value: animateMock,
    });

    try {
      const { container } = render(
        <>
          <SiteInteractions />
          <main id="main-content">
            <div className="home-page">
              <section className="home-hero" data-testid="hero" />
              <section data-testid="stats-section" />
              <section aria-labelledby="get-involved-heading">
                <div className="grid">
                  <div data-testid="give-card" />
                  <div data-testid="volunteer-card" />
                  <div data-testid="sponsor-card" />
                </div>
              </section>
              <section data-testid="stories-section">
                <div className="grid">
                  <article data-testid="first-story" />
                  <article data-testid="second-story" />
                </div>
              </section>
            </div>
          </main>
        </>
      );

      const getTarget = (testId: string) =>
        container.querySelector(`[data-testid="${testId}"]`);
      const hero = getTarget('hero');
      const statsSection = getTarget('stats-section');
      const giveCard = getTarget('give-card');
      const volunteerCard = getTarget('volunteer-card');
      const sponsorCard = getTarget('sponsor-card');
      const firstStory = getTarget('first-story');
      const secondStory = getTarget('second-story');

      expect(observedTargets).not.toContain(hero);
      expect(observedTargets).toEqual(
        expect.arrayContaining([
          statsSection,
          giveCard,
          volunteerCard,
          sponsorCard,
          firstStory,
          secondStory,
        ])
      );

      const entries = observedTargets.map(
        (target) => ({ target, isIntersecting: true }) as IntersectionObserverEntry
      );
      act(() => intersectionCallback?.(entries, observer));

      expect(animateMock).toHaveBeenCalledTimes(observedTargets.length);
      expect(animatedTargets).toEqual(observedTargets);
      expect(
        animationFrames.map((frames) => frames[0]?.transform)
      ).toEqual([
        'translateX(-24px)',
        'translateX(24px)',
        'translateX(-24px)',
        'translateX(-24px)',
        'translateY(14px)',
        'translateX(24px)',
        'translateX(-24px)',
        'translateX(24px)',
      ]);
      expect(animationOptions.map(({ delay }) => delay)).toEqual([
        0, 0, 0, 0, 70, 140, 0, 70,
      ]);
      expect(animations.every((animation) => typeof animation.onfinish === 'function')).toBe(
        true
      );
    } finally {
      if (observerDescriptor) {
        Object.defineProperty(window, 'IntersectionObserver', observerDescriptor);
      } else {
        Reflect.deleteProperty(window, 'IntersectionObserver');
      }
      if (animateDescriptor) {
        Object.defineProperty(Element.prototype, 'animate', animateDescriptor);
      } else {
        Reflect.deleteProperty(Element.prototype, 'animate');
      }
    }
  });
});
