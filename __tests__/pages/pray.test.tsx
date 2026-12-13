import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import PrayPage from '@/app/(content)/get-involved/pray/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({ usePathname: () => '/get-involved/pray' }));

describe('PrayPage', () => {
  it('renders the prayer title and invitation', () => {
    render(<PrayPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Pray' })).toBeInTheDocument();
    expect(
      screen.getByText(/We invite you to partner with us in prayer/i)
    ).toBeInTheDocument();
  });

  it('renders the requested prayer points', () => {
    render(<PrayPage />);
    expect(screen.getByRole('heading', { level: 3, name: 'Children and Learners' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Financial Provision' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Turkana Mission Outreach' })).toBeInTheDocument();
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<PrayPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
