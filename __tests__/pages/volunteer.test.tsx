/**
 * Tests for the Volunteer page — /get-involved/volunteer
 *
 * Covers:
 *   - Rendering without error
 *   - Correct H1 heading
 *   - Education and Complementary Programmes rendered as the two volunteering areas
 *   - Mission trips section present
 *   - CTA tagline and "Become a Volunteer" link present with correct destination
 *   - No invented content (statistics, quotes)
 *   - axe accessibility check
 */
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import VolunteerPage from '@/app/(content)/get-involved/volunteer/page';

expect.extend(toHaveNoViolations);

jest.mock('next/navigation', () => ({
  usePathname: () => '/get-involved/volunteer',
}));

describe('VolunteerPage', () => {
  it('renders without error', () => {
    render(<VolunteerPage />);
    // Page renders if no error is thrown
    expect(document.body).toBeTruthy();
  });

  it('has a single H1 with the text "Volunteer"', () => {
    render(<VolunteerPage />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Volunteer');
  });

  it('renders the shared hero with an outreach photograph', () => {
    render(<VolunteerPage />);
    expect(
      screen.getByRole('img', {
        name: 'Participants meet during a school-based outreach activity.',
      })
    ).toBeInTheDocument();
  });

  it('renders the two programme areas as H3', () => {
    render(<VolunteerPage />);
    const expectedAreas = ['Education', 'Complementary Programmes'];
    for (const area of expectedAreas) {
      expect(
        screen.getByRole('heading', { level: 3, name: area })
      ).toBeInTheDocument();
    }
  });

  it('renders the hero without an action and photographs for both volunteer areas', () => {
    render(<VolunteerPage />);
    const hero = screen.getByRole('region', { name: 'Volunteer' });
    expect(within(hero).queryByRole('link')).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'A teacher supports pupils with classroom learning materials.',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', {
        name: 'Community members take part in an outreach meeting.',
      })
    ).toBeInTheDocument();
  });

  it('renders two volunteering areas in an accessible list', () => {
    render(<VolunteerPage />);
    const list = screen.getByRole('list', { name: /volunteering areas/i });
    expect(list.querySelectorAll(':scope > li')).toHaveLength(2);
    expect(screen.getByText(/teacher professional development and training/i)).toBeInTheDocument();
    expect(screen.getByText(/community and family outreach/i)).toBeInTheDocument();
  });

  it('renders Mission Trips section heading', () => {
    render(<VolunteerPage />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Mission Trips' })
    ).toBeInTheDocument();
  });

  it('preserves the original visit duration and individual-or-group options', () => {
    render(<VolunteerPage />);
    expect(
      screen.getByText(/individual or as a group for one week up to one month/i)
    ).toBeInTheDocument();
  });

  it('uses an authentic volunteer photograph for the mission-trip section', () => {
    render(<VolunteerPage />);
    expect(
      screen.getByRole('img', {
        name: 'SeedPower volunteers and partners gather outside a school.',
      })
    ).toBeInTheDocument();
  });

  it('renders the Get Involved heading', () => {
    render(<VolunteerPage />);
    expect(
      screen.getByRole('heading', {
        name: /get involved/i,
      })
    ).toBeInTheDocument();
  });

  it('renders the three Get Involved choices', () => {
    render(<VolunteerPage />);
    expect(screen.getByRole('region', { name: /get involved/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^donate$/i })).toHaveAttribute('href', '/give/donate');
    expect(screen.getByRole('link', { name: /^pray$/i })).toHaveAttribute('href', '/get-involved/pray');
    expect(screen.getAllByRole('link', { name: /^volunteer$/i })[0]).toHaveAttribute('href', '/get-involved/volunteer');
  });

  it('does not render any statistics or invented figures', () => {
    render(<VolunteerPage />);
    // The page should contain no numeric stat patterns that could be invented
    // Check that no text resembles "X families", "X people" etc.
    expect(screen.queryByText(/\d+,\d+ (families|people)/i)).not.toBeInTheDocument();
  });

  it('volunteering areas list has an accessible label', () => {
    render(<VolunteerPage />);
    expect(
      screen.getByRole('list', { name: /volunteering areas/i })
    ).toBeInTheDocument();
  });

  it('passes axe accessibility check', async () => {
    const { container } = render(<VolunteerPage />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
