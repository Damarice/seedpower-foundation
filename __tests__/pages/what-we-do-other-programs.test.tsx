import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import OtherProgramsPage from '@/app/(content)/what-we-do/other-programs/page';

expect.extend(toHaveNoViolations);
jest.mock('next/navigation', () => ({
  usePathname: () => '/what-we-do/other-programs',
}));

describe('OtherProgramsPage', () => {
  it('has a single H1 and distinct sections for WASH, food, and outreach', () => {
    render(<OtherProgramsPage />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Other Programs' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Water, Sanitation & Hygiene' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Sustainable Food Project' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Community Outreach' })
    ).toBeInTheDocument();
  });

  it('does not include the women’s ministry content', () => {
    render(<OtherProgramsPage />);
    expect(
      screen.queryByText(/women[’']s (?:empowerment|ministry)|women ministry/i)
    ).not.toBeInTheDocument();
  });

  it('preserves the separate campus water figures and units', () => {
    render(<OtherProgramsPage />);
    expect(screen.getByText('220')).toBeInTheDocument();
    expect(screen.getByText('360')).toBeInTheDocument();
    expect(screen.getByText('155')).toBeInTheDocument();
    expect(screen.getByText('290')).toBeInTheDocument();
    expect(screen.getByText('Community members')).toBeInTheDocument();
    expect(screen.getByText('Community families')).toBeInTheDocument();
    expect(screen.queryByText(/650|1,025/)).not.toBeInTheDocument();
  });

  it('keeps the food project marked in development and lists its planned components', () => {
    render(<OtherProgramsPage />);
    expect(screen.getByText('In Development')).toBeInTheDocument();
    for (const component of [
      'Poultry Farming',
      'Aquaponics',
      'Regenerative Gardening',
      'Dairy Farming',
    ]) {
      expect(screen.getByText(component)).toBeInTheDocument();
    }
    expect(
      screen.queryByText(/currently operational|is now running|has launched/i)
    ).not.toBeInTheDocument();
  });

  it('preserves the original outreach activities and states the reach caveat', () => {
    render(<OtherProgramsPage />);
    expect(screen.getByRole('heading', { name: 'Relief Food Programmes' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Child Rights Advocacy' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Substance Abuse Prevention' })).toBeInTheDocument();
    expect(
      screen.getByText(/3,600 people have been reached; it does not specify a timeframe/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /donate now/i })).toHaveAttribute(
      'href',
      '/give/donate'
    );
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<OtherProgramsPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
