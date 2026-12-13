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

  it('renders the three Get Involved choices', () => {
    render(<PrayPage />);
    expect(screen.getByRole('region', { name: /get involved/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^donate$/i })).toHaveAttribute('href', '/give/donate');
    expect(screen.getByRole('link', { name: /^pray$/i })).toHaveAttribute('href', '/get-involved/pray');
    expect(screen.getByRole('link', { name: /^volunteer$/i })).toHaveAttribute('href', '/get-involved/volunteer');
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<PrayPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
