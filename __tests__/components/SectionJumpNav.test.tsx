import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { SectionJumpNav } from '@/components/layout/SectionJumpNav';

const items = [
  { id: 'campuses', label: 'Our Campuses' },
  { id: 'teachers', label: 'Teacher Development' },
] as const;

describe('SectionJumpNav', () => {
  it('links to page sections and updates the current item when selected', () => {
    render(
      <>
        <SectionJumpNav items={items} />
        <h2 id="campuses">Our Campuses</h2>
        <h2 id="teachers">Teacher Development</h2>
      </>
    );

    const campusesLink = screen.getByRole('link', { name: 'Our Campuses' });
    const teachersLink = screen.getByRole('link', { name: 'Teacher Development' });

    expect(campusesLink).toHaveAttribute('href', '#campuses');
    expect(campusesLink).toHaveAttribute('aria-current', 'location');

    fireEvent.click(teachersLink);

    expect(teachersLink).toHaveAttribute('aria-current', 'location');
    expect(campusesLink).not.toHaveAttribute('aria-current');
  });
});
