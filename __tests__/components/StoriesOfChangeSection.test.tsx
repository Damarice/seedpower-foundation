import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { StoriesOfChangeSection } from '@/components/sections/StoriesOfChangeSection';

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

describe('StoriesOfChangeSection', () => {
  it('slides between stories with the controls and keyboard arrows', () => {
    const { container } = render(<StoriesOfChangeSection />);
    const track = container.querySelector('.transition-transform');

    expect(
      screen.getByRole('heading', { name: 'Growing Across Two Campuses' })
    ).toBeInTheDocument();
    expect(track).toHaveStyle({ transform: 'translateX(-0%)' });

    fireEvent.click(screen.getByRole('button', { name: 'Next story' }));
    expect(
      screen.getByRole('heading', { name: 'Bringing Clean Water Closer' })
    ).toBeInTheDocument();
    expect(track).toHaveStyle({ transform: 'translateX(-100%)' });
    expect(
      screen.getByRole('article', {
        name: '2 of 2: Bringing Clean Water Closer',
      })
    ).toBeInTheDocument();

    fireEvent.keyDown(screen.getByRole('region', { name: 'Stories of Change' }), {
      key: 'ArrowLeft',
    });
    expect(
      screen.getByRole('heading', { name: 'Growing Across Two Campuses' })
    ).toBeInTheDocument();

    const activeSlide = screen.getByRole('article', {
      name: '1 of 2: Growing Across Two Campuses',
    });
    firePointerEvent(activeSlide, 'pointerdown', 1, 240, 120);
    firePointerEvent(activeSlide, 'pointerup', 1, 160, 124);
    expect(
      screen.getByRole('heading', { name: 'Bringing Clean Water Closer' })
    ).toBeInTheDocument();

    firePointerEvent(activeSlide, 'pointerdown', 2, 220, 120);
    firePointerEvent(activeSlide, 'pointerup', 2, 140, 220);
    expect(
      screen.getByRole('heading', { name: 'Bringing Clean Water Closer' })
    ).toBeInTheDocument();
  });
});
