import React from 'react';
import { fireEvent, render } from '@testing-library/react';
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
});
