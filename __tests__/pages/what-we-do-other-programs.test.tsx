import React from 'react';
import { render, screen, within } from '@testing-library/react';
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
      screen.getByRole('heading', { level: 1, name: 'Complementary Programmes' })
    ).toBeInTheDocument();
    expect(screen.queryByText('What We Do', { exact: true })).not.toBeInTheDocument();
    expect(
      screen.getByText(/WASH, community outreach, and sustainable projects support healthier learning and a more resilient future/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Water, Sanitation & Hygiene (WASH)' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Sustainable Food Project' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'SeedPower Guest House – A Sustainability Initiative',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Community Outreach Initiatives' })
    ).toBeInTheDocument();
    expect(
      within(
        screen.getByRole('region', { name: 'Complementary Programmes' })
      ).getByRole('link', { name: 'Explore WASH' })
    ).toHaveAttribute('href', '#wash');
  });

  it('describes the guest house as a sustainability initiative', () => {
    render(<OtherProgramsPage />);
    expect(
      screen.getByText(/SeedPower is constructing a guest house as part of its long-term sustainability strategy/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/strengthen the Foundation’s financial resilience, reduce its dependence on donations alone/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Guest house construction photography placeholder',
      })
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
    expect(screen.getByText('225')).toBeInTheDocument();
    expect(screen.getByText('360')).toBeInTheDocument();
    expect(screen.getByText('185')).toBeInTheDocument();
    expect(screen.getByText('315')).toBeInTheDocument();
    expect(screen.getAllByText('Students')).toHaveLength(2);
    expect(screen.getAllByText('Families')).toHaveLength(2);
    expect(screen.queryByText(/650|1,025/)).not.toBeInTheDocument();
  });

  it('keeps the food project marked in development and lists its planned components', () => {
    render(<OtherProgramsPage />);
    expect(screen.getByText('In Development')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Food Project Components' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/SeedPower’s sustainable food and agriculture project continues to expand and develop/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/Once operational/i)).not.toBeInTheDocument();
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

  it('shows the new community outreach initiatives and removes the old location-specific copy', () => {
    render(<OtherProgramsPage />);
    expect(screen.getByRole('heading', { name: 'Food and Nutrition Support' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Medical and Healthcare Support' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Water, Sanitation and Hygiene (WASH)' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Advocacy and Awareness' })).toBeInTheDocument();
    expect(
      screen.getByText(/reaching vulnerable communities both locally and in underserved regions such as Turkana/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/3,600 people have been reached/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/substance-abuse prevention in Nyakach and Oyugis/i)).not.toBeInTheDocument();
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
