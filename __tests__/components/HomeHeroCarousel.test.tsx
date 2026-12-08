import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { HomeHeroCarousel } from '@/components/sections/HomeHeroCarousel';

function firePointerEvent(
  target: HTMLElement,
  type: 'pointerdown' | 'pointerup',
  pointerId: number,
  clientX: number,
  clientY: number
) {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    clientX,
    clientY,
  });
  Object.defineProperties(event, {
    pointerId: { value: pointerId },
    pointerType: { value: 'touch' },
  });
  fireEvent(target, event);
}

describe('HomeHeroCarousel', () => {
  it('renders the mission headline, description, CTA, and authentic hero image', () => {
    render(<HomeHeroCarousel />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every potential deserves a chance to shine.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Education for vulnerable children, especially children with special needs, is at the heart of our work.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Discover Our Mission' })
    ).toHaveAttribute('href', '/who-we-are');
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText(/375|1,738/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Pupils and staff gather for an outdoor school assembly.',
      })
    ).toBeInTheDocument();
  });

  it('navigates through all three slides with controls and keyboard arrows', () => {
    render(<HomeHeroCarousel />);
    const carousel = screen.getByRole('region', { name: 'Homepage highlights' });

    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.getByRole('group', { name: '2 of 3' })).toHaveClass(
      'hero-content-enter-next'
    );
    expect(carousel.querySelector('.hero-image-enter-next')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Opening doors to brighter futures.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'We create inclusive learning opportunities that help children reach their full potential.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Explore Our Schools' })
    ).toHaveAttribute('href', '/what-we-do/education');
    expect(
      screen.getByRole('img', {
        name: 'Children in school uniforms play outdoors at school.',
      })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText(/375|1,738|EDUCATION/i)).not.toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole('region', { name: 'Homepage highlights' }), {
      key: 'ArrowRight',
    });
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Supporting children and communities.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'WASH, the food project in development, and community outreach complement our education work.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Explore Complementary Programmes' })
    ).toHaveAttribute('href', '/what-we-do/other-programs');
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText(/375|1,738/i)).not.toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole('region', { name: 'Homepage highlights' }), {
      key: 'ArrowLeft',
    });
    expect(screen.getByRole('group', { name: '2 of 3' })).toHaveClass(
      'hero-content-enter-previous'
    );
    expect(
      carousel.querySelector('.hero-image-enter-previous')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Opening doors to brighter futures.',
      })
    ).toBeInTheDocument();
  });

  it('navigates directly with slide indicators', () => {
    render(<HomeHeroCarousel />);
    fireEvent.click(
      screen.getByRole('button', {
        name: 'Go to slide 3',
      })
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Supporting children and communities.',
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('group', { name: '3 of 3' })).toHaveClass(
      'hero-content-enter-previous'
    );
  });

  it('supports horizontal swipes without hijacking vertical scrolling or controls', () => {
    jest.useFakeTimers();
    render(<HomeHeroCarousel />);
    const carousel = screen.getByRole('region', { name: 'Homepage highlights' });

    firePointerEvent(carousel, 'pointerdown', 1, 240, 120);
    firePointerEvent(carousel, 'pointerup', 1, 160, 124);
    expect(screen.getByRole('group', { name: '2 of 3' })).toBeInTheDocument();

    firePointerEvent(carousel, 'pointerdown', 2, 220, 120);
    firePointerEvent(carousel, 'pointerup', 2, 140, 220);
    expect(screen.getByRole('group', { name: '2 of 3' })).toBeInTheDocument();

    const nextButton = screen.getByRole('button', { name: 'Next slide' });
    firePointerEvent(nextButton, 'pointerdown', 3, 240, 120);
    firePointerEvent(nextButton, 'pointerup', 3, 140, 120);
    expect(screen.getByRole('group', { name: '2 of 3' })).toBeInTheDocument();

    firePointerEvent(carousel, 'pointerdown', 4, 140, 120);
    firePointerEvent(carousel, 'pointerup', 4, 220, 120);
    expect(screen.getByRole('group', { name: '1 of 3' })).toBeInTheDocument();
    jest.useRealTimers();
  });

  it('provides exactly three slides and three indicators', () => {
    render(<HomeHeroCarousel />);
    expect(screen.getByRole('group', { name: '1 of 3' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Go to slide/ })).toHaveLength(3);
  });

  it('automatically advances every five seconds and restarts the interval after manual navigation', () => {
    jest.useFakeTimers();
    render(<HomeHeroCarousel />);

    act(() => jest.advanceTimersByTime(4999));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every potential deserves a chance to shine.',
      })
    ).toBeInTheDocument();
    act(() => jest.advanceTimersByTime(1));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Opening doors to brighter futures.',
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('group', { name: '2 of 3' })).toHaveClass(
      'hero-content-enter-next'
    );

    act(() => jest.advanceTimersByTime(4000));
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    act(() => jest.advanceTimersByTime(4999));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Supporting children and communities.',
      })
    ).toBeInTheDocument();
    act(() => jest.advanceTimersByTime(1));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every potential deserves a chance to shine.',
      })
    ).toBeInTheDocument();

    jest.useRealTimers();
  });

  it('pauses autoplay while hovered or focused and resumes after interaction', () => {
    jest.useFakeTimers();
    render(<HomeHeroCarousel />);
    const carousel = screen.getByRole('region', { name: 'Homepage highlights' });

    fireEvent.mouseEnter(carousel);
    act(() => jest.advanceTimersByTime(5000));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every potential deserves a chance to shine.',
      })
    ).toBeInTheDocument();
    fireEvent.mouseLeave(carousel);
    act(() => jest.advanceTimersByTime(5000));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Opening doors to brighter futures.',
      })
    ).toBeInTheDocument();

    fireEvent.focus(carousel);
    act(() => jest.advanceTimersByTime(5000));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Opening doors to brighter futures.',
      })
    ).toBeInTheDocument();
    fireEvent.blur(carousel, { relatedTarget: document.body });
    act(() => jest.advanceTimersByTime(5000));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Supporting children and communities.',
      })
    ).toBeInTheDocument();

    jest.useRealTimers();
  });

  it('disables autoplay when reduced motion is requested', () => {
    jest.useFakeTimers();
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = jest.fn().mockReturnValue({
      matches: true,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    render(<HomeHeroCarousel />);
    act(() => jest.advanceTimersByTime(10000));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every potential deserves a chance to shine.',
      })
    ).toBeInTheDocument();

    window.matchMedia = originalMatchMedia;
    jest.useRealTimers();
  });

  it('provides an accessible pause and play control', () => {
    jest.useFakeTimers();
    render(<HomeHeroCarousel />);

    const pauseButton = screen.getByRole('button', { name: 'Pause carousel' });
    const progress = screen
      .getByRole('button', { name: 'Go to slide 1' })
      .querySelector('.hero-indicator-progress');
    expect(progress).toHaveStyle({ animationPlayState: 'running' });
    expect(pauseButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(pauseButton);
    expect(progress).toHaveStyle({ animationPlayState: 'paused' });
    expect(
      screen.getByRole('button', { name: 'Play carousel' })
    ).toHaveAttribute('aria-pressed', 'true');

    act(() => jest.advanceTimersByTime(5000));
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Every potential deserves a chance to shine.',
      })
    ).toBeInTheDocument();

    jest.useRealTimers();
  });
});
